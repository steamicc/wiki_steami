---
title: Exemples DAPLINK_FLASH
sidebar_label: DAPLINK_FLASH (fichier sur le lecteur USB)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore readfrom writeto -->

# Exemples DAPLINK_FLASH : fichier sur le lecteur USB

Le DAPLink est le second microcontrôleur de la carte, un STM32F103 : c'est lui qui fait apparaître le lecteur **STEAMI** sur l'ordinateur et qui transmet les programmes au microcontrôleur principal. Il garde aussi **un fichier** dans une mémoire flash externe de 8 Mo, la W25Q64, et le montre sur le lecteur **STEAMI** comme un fichier ordinaire. Un programme MicroPython peut écrire dans ce fichier et le relire : c'est un moyen simple d'enregistrer des mesures et de les récupérer ensuite sur l'ordinateur, sans câble série.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

MicroPython tourne sur le microcontrôleur principal, le STM32WB55, qui n'est pas relié à cette mémoire : elle est branchée au STM32F103. Le programme ne touche donc jamais la mémoire lui-même. Il envoie des commandes au DAPLink par le [bus I²C interne](../communication#bus-interne-i2c1) de la carte, à l'adresse `0x3B` (ajouter des octets à la fin du fichier, lire un bloc du fichier…), et c'est le DAPLink qui lit ou écrit la flash. Le protocole et ses commandes sont décrits sur la page [DAPLink](/docs/software/daplink#protocole-i2c), la mémoire sur la page [Flash W25Q64](/docs/hardware/main-components/w25q64).

Le DAPLink (STM32F103) équipe les trois releases de la carte, **V1c, V1b et V1a** (voir [Révisions de la carte](/docs/hardware/revisions)). Dans le dossier de conception, la mémoire W25Q64 est reliée au STM32F103 (voir [Conception — Communication](/docs/design/communication)) et le bus I²C interne est partagé entre le STM32WB55 et le STM32F103 (voir [Conception — MCU et stockage](/docs/design/mcu-storage)). Le raccordement du STM32F103 à ce bus figure toutefois dans la description de l'indice B du circuit imprimé (« F103->I2C1&SPI2 », voir [Indices du circuit imprimé](/docs/hardware/revisions#indices-du-circuit-imprimé)), alors que les cartes V1a utilisent un circuit imprimé de la série A (A, A1 ou A2) : sa présence sur la V1a n'est donc pas établie. Ces exemples devraient marcher sur la V1c et sur la V1b ; cela n'a pas été vérifié sur une carte pour cette page. Ce qui compte surtout, c'est le firmware du DAPLink : la relecture du fichier demande un firmware de mars 2026 ou plus récent (voir [Le driver en bref](#le-driver-en-bref)), et `config_zone.py` un firmware qui a la zone de configuration.

Ces exemples sont ceux de la bibliothèque micropython-steami-lib, dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/daplink_flash/examples`}><code>lib/daplink_flash/examples</code></a>. Ils écrivent leurs messages en anglais, dans la console. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La section [Le fichier du disque USB](../stockage#le-fichier-du-disque-usb) de la page Stockage donne un programme plus court qui écrit dans le même fichier, et les règles à connaître sur son nom, sa mise à jour sur le lecteur et son effacement.

Deux exemples ne font que lire : [`flash_info.py`](#flash_info) affiche ce que le DAPLink dit du fichier, et [`read_file.py`](#read_file) affiche son contenu. [`data_logger.py`](#data_logger) **ajoute des lignes** au fichier sans effacer les précédentes : une mesure toutes les 10 secondes. Deux exemples **renomment le fichier et l'effacent** avant d'y écrire : [`write_csv.py`](#write_csv), quatre lignes fixes dans **DATA.CSV**, et [`sensor_log.py`](#sensor_log), 200 lignes de mesures simulées dans **SENSORS.CSV**, dont il calcule ensuite les statistiques. [`erase_flash.py`](#erase_flash) **efface le fichier**, sans rien demander. Le dernier, [`config_zone.py`](#config_zone), teste les commandes de la zone de configuration du DAPLink : il **efface cette zone**, où sont gardées les informations de la carte et les calibrations de ses capteurs, y laisse des données de test, et efface aussi le fichier.

Chaque exemple a un bouton **Essayer sur la carte** (voir [Essayer le code MicroPython sur la carte](../essayer)). Seul `data_logger.py` ne s'arrête pas de lui-même : il tourne jusqu'à un clic sur **Arrêter**. Les cinq exemples qui modifient la carte, `data_logger.py`, `write_csv.py`, `sensor_log.py`, `erase_flash.py` et `config_zone.py`, demandent une confirmation avant de se lancer.

## Le driver en bref

Le fichier se pilote avec deux classes de la bibliothèque, l'une posée sur l'autre :

- `bridge = DaplinkBridge(I2C(1))` crée le **pont** : la liaison I²C avec le DAPLink, à l'adresse `0x3B`, sur le bus interne de la carte, `I2C(1)`. Il sait envoyer une commande, attendre que le DAPLink ait fini (registre d'état) et lire son registre d'erreur. Il sert aussi à `SteamiConfig`, qui lit la zone de configuration, et lit lui-même la release du firmware DAPLink. Ses fonctions sont décrites dans [DAPLink — DaplinkBridge](/docs/software/daplink#daplinkbridge).
- `flash = DaplinkFlash(bridge)` crée le driver du fichier, qui passe par ce pont. Sa création n'envoie rien au DAPLink : c'est la première commande qui révèle un pont absent, par une `OSError`.

Les exemples utilisent ces fonctions du driver `DaplinkFlash` :

- `get_filename()` demande au DAPLink le nom du fichier, au format 8.3 des clés USB : 8 caractères au plus pour le nom, 3 pour l'extension. Elle renvoie le couple `(nom, extension)`, sans les espaces de remplissage. Si aucun nom n'a jamais été donné, la zone du nom est effacée : ses octets `0xFF` ne sont pas du texte, et la fonction lève une `UnicodeError`, comme le note un commentaire de `data_logger.py`. `flash_info.py`, `read_file.py` et `erase_flash.py` ne l'interceptent pas : sur un fichier sans nom, ils s'arrêtent sur cette erreur.
- `set_filename("LOG", "CSV")` donne un nom au fichier. Le driver passe les lettres en majuscules, garde les 8 premiers caractères du nom et les 3 premiers de l'extension, et complète par des espaces. Il ne vérifie pas les caractères et ne relit pas le nom ; il rend la main dès la commande envoyée, et c'est la commande suivante qui attend que le DAPLink ait enregistré le nom. Changer le nom n'efface pas le contenu.
- `write(texte)` ajoute `texte` à la **fin** du fichier. Le texte part en morceaux de 30 octets au plus, un par commande d'écriture, et le driver attend avant chacun que le DAPLink ait fini le précédent. Après le dernier, il attend encore, puis lit le registre d'erreur : s'il ne vaut pas 0 (fichier plein, par exemple), `write()` lève une `OSError`, `DAPLink Flash write error: 0x04` pour un fichier plein. Sinon, elle renvoie le nombre d'octets envoyés.
- `write_line(texte)` fait la même chose avec `texte` suivi d'un retour à la ligne.
- `clear_flash()` efface le contenu du fichier et garde son nom. Le DAPLink efface la mémoire par blocs de 64 Ko jusqu'à la fin du fichier, et ne fait rien d'autre pendant ce temps : de moins d'une seconde pour un petit fichier à une vingtaine de secondes pour une mémoire pleine. La fonction n'attend pas la fin : elle rend la main dès la commande envoyée, et c'est la commande suivante qui attend, 30 secondes au plus. Elle ne vérifie pas non plus que le fichier est vide ensuite.
- `read_sector(n)` lit le bloc numéro `n` du fichier, 256 octets appelés **secteur**. Elle envoie le numéro sur deux octets, attend 200 ms pour laisser le DAPLink préparer sa réponse, puis lit les 256 octets, sans regarder le registre d'erreur.
- `read()` relit le fichier depuis son début, secteur par secteur, et s'arrête au premier octet `0xFF`, la fin du fichier. Elle renvoie des `bytes`, que les exemples transforment en texte avec `decode()`. Chaque secteur prend un peu plus de 0,2 seconde : compter près d'une seconde par kilo-octet, et tout le fichier est gardé en mémoire vive. `read(1024)` renvoie exactement 1024 octets, sans s'arrêter à la fin du fichier : les `0xFF` qui suivent en font partie, et c'est au programme de couper au premier, comme le fait [`data_logger.py`](#data_logger).
- `device_id()`, `busy()`, `_status()` et `_error()` appartiennent au pont : elles lisent l'identifiant du DAPLink (`0x4C`), son bit BUSY, son registre d'état brut et son registre d'erreur brut, ce qui le remet à 0.

Avant chaque commande, le driver attend que le bit BUSY du DAPLink retombe, en relisant son registre d'état toutes les 5 ms. Au bout de 30 secondes, il abandonne avec l'erreur `OSError: DAPLink bridge busy timeout`.

Deux propriétés de la mémoire expliquent le fonctionnement du fichier :

- Une flash effacée contient des octets `0xFF`, et le fichier s'arrête au premier `0xFF`. C'est ainsi que le DAPLink trouve la fin du fichier : avant chaque ajout, il la cherche en parcourant la mémoire, ce qui prend quelques secondes quand le fichier est presque plein. Pour la même raison, le fichier ne peut pas contenir l'octet `0xFF` ; le texte, lui, n'en contient jamais.
- Une flash ne se réécrit pas comme une mémoire vive : un octet déjà écrit ne peut plus être modifié sans effacer d'abord tout un bloc de la mémoire. Le DAPLink ne permet donc que deux façons de modifier le fichier, et le driver n'en propose pas d'autre : l'ajout à la fin (`write()`, `write_line()`) et l'effacement complet, `clear_flash()`. Le fichier peut atteindre 8 384 512 octets : les 8 Mo de la mémoire, moins les 4 derniers Ko, qui gardent le nom.

**Avec un ancien firmware DAPLink** : `read_sector()` envoie le numéro du secteur sur deux octets, que les firmwares antérieurs à mars 2026 refusent. Avec un tel firmware, le fichier paraît vide au programme : `read_file.py` affiche `(empty)`, `write_csv.py` n'affiche rien après `File content:`, et `data_logger.py` réécrit son en-tête à chaque lancement. La page [DAPLink](/docs/software/daplink#mise-à-jour-du-firmware) indique comment mettre le firmware à jour.

## `flash_info.py` {#flash_info}

**Ce qu'on observe** : la console écrit une seule fois ce que le DAPLink dit du pont et du fichier, une information par ligne, puis le programme s'arrête. D'après le code de l'exemple, sur une carte dont le fichier s'appelle **LOG.CSV**, avec un firmware DAPLink récent :

```text
=== DAPLink Flash Info ===
WHO_AM_I: 0x4C
STATUS:   0x01
ERROR:    0x00
Busy:     False
Filename: LOG.CSV
```

Le programme s'arrête plus tôt dans deux cas :

- le STM32F103 ne répond pas sur le bus I²C : le programme s'arrête sur une `OSError` dès la ligne `WHO_AM_I` ;
- le fichier n'a jamais reçu de nom : le programme s'arrête sur une `UnicodeError` à la place de la ligne `Filename:` (voir [Le driver en bref](#le-driver-en-bref)).

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/flash_info.py

```

**Comment ça marche** : c'est une version plus courte du croquis Arduino [flash_info](../../arduino/exemples/daplink-flash#flash_info), qui ne mesure pas le fichier et ne teste pas la zone de configuration. `device_id()` lit l'identifiant du DAPLink, `0x4C`, et `format()` l'écrit en hexadécimal sur deux chiffres.

`_status()` lit le registre d'état sans l'interpréter. Son bit 7, BUSY, vaut 1 tant que le DAPLink exécute une commande ; son bit 0, VERSION, vaut 1 sur un firmware qui sait donner sa release, à partir de la release 2026-11-29.5 (voir [Commande GET_VERSION](/docs/software/daplink#commande-get_version)). Au repos, la ligne affiche donc `0x01` avec un firmware récent et `0x00` avec un firmware plus ancien. `_error()` lit le registre d'erreur, ce qui le remet à 0 : bit 0, paramètre invalide ; bit 1, nom de fichier invalide ; bit 2, fichier plein ; bit 7, échec de la dernière commande. Le firmware efface ce bit 7 à chaque nouvelle commande, lecture du registre d'état comprise : la ligne affiche donc en général `0x00`. `busy()` relit le registre d'état et ne garde que le bit BUSY, écrit `True` ou `False` par `print()`. `get_filename()` donne enfin le nom. Le programme ne fait que lire : rien n'est écrit dans la flash externe ni dans la zone de configuration.

## `data_logger.py` {#data_logger}

**Ce qu'on observe** : quand le fichier a déjà un nom, la console commence par l'afficher. Elle recopie ensuite le début du fichier, puis écrit une ligne `Logged: …` tout de suite, et une autre toutes les 10 secondes environ : le nombre de secondes depuis le lancement du programme, puis la valeur lue sur la broche **P3**. Chacune de ces lignes est ajoutée au fichier du lecteur **STEAMI**. D'après le code de l'exemple, sur une carte dont le fichier s'appelle déjà **MESURES.CSV** et ne contient que quelques lignes :

```text
File: MESURES.CSV
Current content (first 34 bytes):
seconds,light
0,512
10,515
20,514

Logged: 1,517
Logged: 11,520
```

Le fichier garde son nom : l'exemple ne l'appelle **LOG.CSV** que s'il n'en a pas encore, et dans ce cas la ligne `File: …` n'apparaît pas. La première ligne enregistrée peut valoir 1 seconde plutôt que 0 : la relecture du début du fichier prend près d'une seconde. Les valeurs de cet extrait sont données pour l'exemple. Le programme tourne jusqu'à un clic sur **Arrêter**.

Quand le fichier contient déjà des lignes, la console en recopie le début (1024 octets au plus) : à chaque lancement, on y retrouve le début du relevé, c'est-à-dire l'en-tête et les premières lignes enregistrées. Dès que le fichier dépasse 1024 octets, ce ne sont donc plus les lignes les plus récentes qui s'affichent. `first 0 bytes` signifie que le fichier est vide, ou que le firmware DAPLink est trop ancien pour le relire (voir [Le driver en bref](#le-driver-en-bref)).

Les autres messages possibles :

- `DAPLink bridge not found.` : le STM32F103 n'a pas répondu sur le bus I²C, ou pas avec l'identifiant `0x4C` ; le programme s'arrête là, sans rien modifier ;
- `Could not name the file.` : l'envoi du nom a échoué (erreur sur le bus I²C, DAPLink resté occupé) ; le programme s'arrête là ;
- `Write failed (flash full?).` à la place d'une ligne `Logged: …` : le DAPLink a signalé une erreur après l'ajout, par exemple parce que le fichier est plein. Le programme continue et réessaie 10 secondes plus tard.

**Matériel** : pour que la deuxième colonne ait un sens, un capteur analogique (par exemple une photorésistance montée en pont diviseur entre 3,3 V et GND) relié à la broche **P3** du connecteur de bord, qui n'a pas de pastille crocodile : il faut un adaptateur pour connecteur de type micro:bit (voir [Broches du connecteur de bord](/docs/hardware/pin-mapping/edge-connector)). Sans rien de branché, l'exemple fonctionne aussi, mais la broche est en l'air et la valeur enregistrée n'a pas de signification.

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/data_logger.py confirm="Nomme LOG.CSV le fichier du disque USB s'il n'a pas encore de nom, puis y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent"

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [data_logger](../../arduino/exemples/daplink-flash#data_logger), avec les mêmes messages et le même fichier. Le programme note l'heure de son lancement avec `ticks_ms()`, puis vérifie que le DAPLink répond avec l'identifiant `0x4C`, la constante `DAPLINK_BRIDGE_WHO_AM_I_VAL` ; une `OSError` du bus compte comme une absence. Il prépare ensuite le fichier en trois temps.

1. **Le nom.** `get_filename()` demande le nom actuel. S'il existe, l'exemple le garde et l'affiche ; sinon, c'est-à-dire si `get_filename()` lève une `ValueError` (la `UnicodeError` d'une zone du nom effacée en est une), `set_filename("LOG", "CSV")` nomme le fichier **LOG.CSV**. L'exemple ne renomme donc jamais un fichier qui a déjà un nom : si un autre programme l'a appelé, par exemple, `TEMP.CSV` (le nom que donne le programme de la section [Écrire dans le fichier](../stockage#écrire-dans-le-fichier)), les lignes s'ajoutent à ce fichier-là, sous ce nom.
2. **La relecture.** `read(1024)` lit exactement les 1024 premiers octets, soit quatre secteurs, `split(b"\xff")[0]` les coupe au premier `0xFF`, la fin du fichier, et l'exemple recopie le reste sur la console.
3. **L'en-tête.** Si le fichier est vide (0 octet lu), l'exemple écrit la ligne d'en-tête `seconds,light`, les noms des deux colonnes du fichier CSV. Si le fichier contient déjà des lignes, il n'écrit pas d'en-tête et les nouvelles lignes s'ajoutent à la suite.

La boucle fabrique ensuite une ligne `secondes,valeur` : `ticks_diff(ticks_ms(), start_ms) // 1000` donne le temps écoulé depuis le lancement, en secondes entières, et `adc.read_u16() >> 6` la tension de la broche P3. `read_u16()` renvoie un nombre de 0 à 65535, proportionnel à la tension entre 0 V et la tension d'alimentation de la carte, 3,3 V ; le décalage de 6 bits le ramène de 0 à 1023, comme `analogRead()` en Arduino avec sa résolution par défaut. Malgré le nom de la colonne, `light`, la carte ne mesure ici aucune lumière par elle-même. `write_line()` ajoute la ligne au fichier ; si elle lève une `OSError`, l'exemple écrit `Write failed (flash full?).`, sinon `Logged: …`. Puis `sleep_ms(PERIOD_MS)` attend 10 secondes. Comme chaque écriture attend le DAPLink, l'intervalle entre deux lignes est un peu plus long que 10 secondes.

**Arrêter** envoie une interruption (Ctrl-C) : elle lève une `KeyboardInterrupt`, que l'exemple intercepte pour sortir de la boucle sans message d'erreur. Les lignes déjà ajoutées restent dans le fichier.

À chaque lancement, le compteur de secondes repart de 0, mais aucun nouvel en-tête n'est écrit : dans le fichier, une nouvelle série se reconnaît à ce retour à une petite valeur. L'exemple n'efface jamais le fichier ; à environ une dizaine d'octets toutes les 10 secondes, il faudrait plusieurs mois de fonctionnement continu pour remplir la mémoire. Pour repartir d'un fichier vide, un programme doit appeler `flash.clear_flash()` : l'exemple [`erase_flash.py`](#erase_flash) le fait.

:::info Le fichier du relevé sur le lecteur STEAMI

**Où le trouver.** Le fichier apparaît sur le lecteur **STEAMI**. Il garde le nom qu'il avait déjà, par exemple **MESURES.CSV** : l'exemple ne le renomme pas. Il ne s'appelle **LOG.CSV** que s'il n'avait pas encore de nom au lancement de l'exemple. Un fichier vide n'apparaît pas sur le lecteur.

**Comment le lire.** Le lecteur montre le fichier tel qu'il était au démarrage du DAPLink : les lignes ajoutées depuis n'y apparaissent pas tout de suite. Pour les voir, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton **Reset** ne suffit pas. Le fichier s'ouvre ensuite avec un éditeur de texte ou un tableur ; selon les réglages régionaux, le tableur peut demander de préciser que le séparateur des colonnes est la virgule.

**Ce qu'il contient.** Du texte, une mesure par ligne, les deux valeurs séparées par une virgule :

```text
seconds,light
0,517
10,522
20,519
1,520
11,518
```

La première ligne est l'en-tête, écrite quand le fichier était vide. Chaque ligne suivante donne le nombre de secondes depuis le lancement du programme et la valeur lue sur la broche P3, de 0 à 1023. Le retour du compteur à une petite valeur, ici de `20` à `1`, marque un nouveau lancement. Les valeurs de cet extrait sont données pour l'exemple.

:::

## `read_file.py` {#read_file}

**Ce qu'on observe** : la console écrit le nom du fichier, puis une ligne vide, puis son contenu, suivi de `---` et de sa longueur en octets. Le programme s'arrête ensuite. D'après le code de l'exemple, sur une carte dont le fichier **NOTES.TXT** ne contient que la ligne `hello` :

```text
Reading file: NOTES.TXT

hello

---
6 bytes
```

La ligne vide avant `---` vient du retour à la ligne final du fichier, que `print()` suit du sien. Un fichier vide donne `(empty)` à la place du contenu et de la longueur, et c'est aussi ce qu'affiche un firmware DAPLink trop ancien pour relire le fichier (voir [Le driver en bref](#le-driver-en-bref)). L'affichage prend du temps : un peu plus de 0,2 seconde par bloc de 256 octets, soit près d'une seconde par kilo-octet. Comme pour [`flash_info.py`](#flash_info), un fichier qui n'a jamais reçu de nom arrête le programme sur une `UnicodeError`, et un DAPLink absent sur une `OSError`.

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/read_file.py

```

**Comment ça marche** : `get_filename()` donne le nom, puis `read()`, sans argument, lit le fichier jusqu'à son premier octet `0xFF`. `decode()` transforme les octets lus en texte pour `print()`, et `len(content)` donne la longueur. Le programme garde tout le fichier en mémoire vive, puis une seconde copie sous forme de texte : il convient à un fichier de quelques kilo-octets, pas à un relevé de plusieurs centaines de kilo-octets, dont la lecture prendrait plusieurs minutes et pourrait manquer de mémoire.

Le programme ne fait que lire. Il n'a pas d'équivalent exact dans les exemples Arduino : le croquis [read_back](../../arduino/exemples/daplink-flash#read_back) affiche aussi le fichier, mais y ajoute ensuite les lignes reçues par le moniteur série.

## `write_csv.py` {#write_csv}

:::warning Cet exemple efface le fichier à chaque lancement

Il renomme le fichier du lecteur **STEAMI** en **DATA.CSV** et **efface tout son contenu**, par exemple un relevé de [`data_logger.py`](#data_logger), avant d'y écrire ses quatre lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : le programme nomme et efface le fichier, y écrit quatre lignes fixes, puis le relit et le recopie dans la console. Il s'arrête ensuite. D'après le code de l'exemple :

```text
WHO_AM_I: 0x4c
Flash erased.
Data written.
File content:
temperature;humidity;pressure
25.3;48.2;1013.5
25.5;47.8;1013.4
25.4;48.0;1013.6

```

`hex()` écrit l'identifiant en minuscules, `0x4c`. `Flash erased.` arrive une demi-seconde après la première ligne, mais l'effacement n'est pas forcément fini : c'est `Data written.` qui peut se faire attendre, de moins d'une seconde à une vingtaine de secondes selon la taille de l'ancien fichier. Après un débranchement puis un rebranchement de la carte, le lecteur **STEAMI** montre le fichier **DATA.CSV** avec ces quatre lignes : l'en-tête, puis trois relevés de température, d'humidité et de pression. Ces valeurs sont écrites dans le programme : elles ne viennent d'aucun capteur.

Le programme n'intercepte aucune erreur : un DAPLink absent l'arrête sur une `OSError` avant toute modification, et une écriture refusée, sur une `OSError` qui indique le registre d'erreur (`DAPLink Flash write error: 0x…`).

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/write_csv.py confirm="Renomme DATA.CSV le fichier du disque USB, efface tout son contenu dans la mémoire flash externe, puis y écrit quatre lignes : le contenu précédent est perdu"

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [write_csv](../../arduino/exemples/daplink-flash#write_csv), qui écrit les mêmes lignes dans le même fichier. Le programme appelle d'abord `set_filename("DATA", "CSV")`, qui renomme le fichier quel que soit son ancien nom, puis `clear_flash()`, qui lance l'effacement de son contenu et rend la main aussitôt. `sleep_ms(500)` attend une demi-seconde, et le premier `write_line()` attend que le DAPLink ait fini l'effacement avant d'écrire. Chaque `write_line()` ajoute une ligne. Enfin, `read()` relit le fichier jusqu'à sa fin : les quatre lignes font 81 octets, un seul secteur. `print(content.decode())` les recopie ; la ligne vide finale vient du retour à la ligne de la dernière ligne, suivi de celui de `print()`.

Contrairement au croquis Arduino, l'exemple ne vérifie ni le nom ni l'effacement. Les colonnes sont séparées par des points-virgules, et non par des virgules comme dans [`data_logger.py`](#data_logger), et les nombres ont un point décimal. Selon ses réglages régionaux, le tableur peut demander de préciser ces deux séparateurs à l'ouverture du fichier.

## `sensor_log.py` {#sensor_log}

:::warning Cet exemple efface le fichier à chaque lancement

Il renomme le fichier du lecteur **STEAMI** en **SENSORS.CSV** et **efface tout son contenu**, par exemple un relevé de [`data_logger.py`](#data_logger), avant d'y écrire ses 200 lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : d'après le code de l'exemple, la console écrit d'abord :

```text
DAPLink Flash WHO_AM_I: 0x4C
Writing 200 rows to SENSORS.CSV ...
```

puis plus rien pendant de longues secondes : le programme efface le fichier, puis y écrit une ligne d'en-tête et 200 lignes de mesures simulées. Chaque ajout attend que le DAPLink ait fini le précédent, et le DAPLink cherche la fin du fichier avant chaque ajout : l'écriture prend de l'ordre d'une minute. Viennent ensuite `Write complete.` et `Reading back...`, puis, après quelques secondes de lecture, `Read 200 data rows.` et le tableau des statistiques :

```text
=== Statistics (200 rows) ===
              Min      Avg      Max
Temp (C):  …
Hum (%):   …
Pres (hPa):…
```

Chaque ligne donne, pour la température, l'humidité et la pression, la plus petite valeur, la moyenne et la plus grande, avec une décimale. La dernière ligne de la console donne la taille du fichier, `File size: 4095 bytes` d'après le code. Le programme s'arrête ensuite.

Les valeurs ne viennent d'aucun capteur : un générateur pseudo-aléatoire les tire entre 20 et 30 °C pour la température, 30 et 70 % pour l'humidité, 990 et 1040 hPa pour la pression. Comme il part toujours de la même valeur, chaque lancement écrit les mêmes lignes et affiche les mêmes statistiques. Après un débranchement puis un rebranchement de la carte, le fichier **SENSORS.CSV** apparaît sur le lecteur **STEAMI** : l'en-tête `row;temperature;humidity;pressure`, puis une ligne par mesure, avec son numéro (de 0 à 199) et les trois valeurs, séparés par des points-virgules.

Le programme n'intercepte aucune erreur : un DAPLink absent l'arrête sur une `OSError` avant toute modification, une écriture refusée sur une `OSError`. Avec un firmware DAPLink trop ancien pour relire le fichier (voir [Le driver en bref](#le-driver-en-bref)), la console écrit `Read 0 data rows.`, le titre et l'en-tête du tableau, puis le programme s'arrête sur une `ZeroDivisionError` : il calcule une moyenne sur 0 ligne.

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/sensor_log.py confirm="Renomme SENSORS.CSV le fichier du disque USB, efface tout son contenu dans la mémoire flash externe, puis y écrit 201 lignes de valeurs simulées : le contenu précédent est perdu"

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [sensor_log](../../arduino/exemples/daplink-flash#sensor_log), avec les mêmes messages et les mêmes lignes. Le nom vient des constantes `FILENAME` et `EXT`, le nombre de lignes de `NUM_ROWS`. Après `set_filename()` et `clear_flash()`, comme [`write_csv.py`](#write_csv), le programme écrit l'en-tête avec `write_line()`.

Pour chaque ligne, le programme tire trois nombres pseudo-aléatoires avec un générateur congruentiel linéaire : `seed = (seed × 1103515245 + 12345)`, gardé sur 31 bits par `& 0x7FFFFFFF`, en partant de 12345. Le reste de la division par 1000, 4000 ou 5000, divisé par 100, s'ajoute à 20, 30 ou 990. `format()` assemble la ligne avec une décimale par valeur (`{:.1f}`), et `write()` l'envoie avec son retour à la ligne, en une seule commande : chaque ligne fait moins de 30 octets.

`read()` relit ensuite tout le fichier, 4095 octets en 16 secteurs. Le programme le découpe aux retours à la ligne, saute l'en-tête et les lignes vides, puis découpe chaque ligne aux points-virgules. Il ignore une ligne qui n'a pas exactement quatre champs et convertit les trois valeurs avec `float()`. Il garde pour chaque colonne la plus petite valeur, la plus grande et la somme, d'où la moyenne, écrite sur 7 caractères avec une décimale (`{:7.1f}`).

## `erase_flash.py` {#erase_flash}

:::danger Cet exemple efface le fichier du lecteur USB

Dès son lancement, sans rien demander, il efface **tout le contenu** du fichier du lecteur **STEAMI**, et l'effacement est **définitif**. Le nom du fichier reste. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : d'après le code de l'exemple, sur une carte dont le fichier s'appelle **LOG.CSV** :

```text
Current file: LOG.CSV
Erasing flash...
Done. Flash is empty.
ERROR: 0x00
```

`Done. Flash is empty.` s'affiche une seconde après `Erasing flash...`, sans vérification : pour un gros fichier, le DAPLink continue d'effacer après la fin du programme, une vingtaine de secondes au plus pour une mémoire pleine. Après un débranchement puis un rebranchement de la carte, le fichier n'apparaît plus sur le lecteur **STEAMI** : un fichier vide n'y est pas montré. Il garde pourtant son nom, que la prochaine écriture réutilise.

Sur un fichier qui n'a jamais reçu de nom, le programme s'arrête sur une `UnicodeError` à la place de la ligne `Current file:`, avant d'avoir rien effacé (voir [Le driver en bref](#le-driver-en-bref)). Un DAPLink absent l'arrête de même sur une `OSError`.

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/erase_flash.py confirm="Efface tout le contenu du fichier du disque USB dans la mémoire flash externe, sans rien demander ; son nom reste. L'effacement est définitif"

```

**Comment ça marche** : `get_filename()` affiche le nom, puis `clear_flash()` envoie la commande d'effacement et rend la main aussitôt. `sleep_ms(1000)` attend une seconde, puis `_error()` lit le registre d'erreur. L'effacement va jusqu'à la fin du fichier : de moins d'une seconde pour un petit fichier à une vingtaine de secondes pour une mémoire pleine. Il garde le nom du fichier, et ne touche pas la zone de configuration, qui se trouve dans la flash interne du STM32F103 et non dans la W25Q64.

Le croquis Arduino qui efface le fichier, [gated_clear_flash](../../arduino/exemples/daplink-flash#gated_clear_flash), demande d'abord d'envoyer le mot `ERASE` par le moniteur série, et vérifie ensuite que le fichier est vide. Cet exemple MicroPython ne demande rien : la seule protection est la confirmation du bouton **Essayer sur la carte**. Enregistré comme `main.py`, il effacerait le fichier à chaque démarrage de la carte.

## `config_zone.py` {#config_zone}

:::danger Cet exemple efface la zone de configuration et le fichier

Sans rien demander, il **efface la zone de configuration** du DAPLink, où `SteamiConfig` garde le code de révision de la carte, son nom, les calibrations de ses capteurs et le compteur de démarrages, et y laisse des données de test. Son test 5 **efface aussi tout le contenu du fichier** du lecteur **STEAMI**. Rien ne permet de retrouver ensuite ces données. Avant de le lancer, sauvegarder la zone (voir [Sauvegarder et réécrire la config zone](/docs/software/daplink#sauvegarder-et-réécrire-la-config-zone)) et copier le fichier sur l'ordinateur. Cet exemple sert à vérifier le firmware DAPLink, pas à utiliser la carte.

:::

La zone de configuration fait 1 Ko, dans la flash interne du STM32F103, entre le bootloader et le firmware d'interface du DAPLink, à l'adresse `0x0800BC00` (voir [Architecture flash F103](/docs/software/daplink#architecture-flash-f103)). Elle reste en place quand le firmware d'interface est mis à jour ou quand le fichier est effacé ; son contenu est décrit dans [La zone de configuration](../stockage#la-zone-de-configuration).

**Ce qu'on observe** : d'après le code de l'exemple, sur une carte dont le firmware DAPLink a la zone de configuration, le programme écrit `WHO_AM_I: 0x4c`, puis passe dix tests. Chacun écrit son titre après une ligne vide, par exemple `--- Test 1: Clear config ---`, puis une ligne par vérification, qui commence par `PASS:` si elle réussit et par `FAIL:` sinon, après deux espaces, par exemple `PASS: no error`. Un résumé termine la série ; quand tout réussit :

```text
========================================
Results: 21 passed, 0 failed
ALL TESTS PASSED
```

Avec au moins un échec, la dernière ligne devient `SOME TESTS FAILED` : le firmware ne se comporte pas comme prévu. Le programme s'arrête ensuite. Les dix tests, les mêmes que ceux du croquis Arduino :

| Test                               | Ce qu'il fait                                                                                     | Vérifications                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1. `Clear config`                  | efface la zone                                                                                    | aucune erreur ; les 256 premiers octets valent `0xFF`                  |
| 2. `Write and read back`           | écrit `{"rev":3,"name":"STeaMi-01"}` au début de la zone                                          | aucune erreur ; le texte relu est le même, et s'arrête là              |
| 3. `Write at offset`               | efface la zone, puis écrit `HELLO` à la position 100                                              | octets 0 à 99 effacés, `HELLO` aux octets 100 à 104, octet 105 effacé  |
| 4. `Write preserves existing data` | efface la zone, puis écrit `FIRST` à la position 0 et `SECOND` à la position 10                   | les deux textes sont là, les octets 5 à 9 restent effacés              |
| 5. `Clear flash preserves config`  | efface la zone, écrit `PERSIST`, puis **efface le fichier** du lecteur USB (commande CLEAR_FLASH) | `PERSIST` est toujours dans la zone                                    |
| 6. `Read second page`              | efface la zone, puis écrit `PAGE2` à la position 256                                              | le premier bloc de 256 octets est vide, le second commence par `PAGE2` |
| 7. `Large write`                   | efface la zone, puis écrit 28 `A`, le plus long texte d'une seule commande                        | les 28 `A` sont là, l'octet suivant est effacé                         |
| 8. `Multiple sequential writes`    | efface la zone, puis écrit cinq fois 10 lettres (`A` à `E`), tous les 20 octets                   | la première, la troisième et la cinquième série sont là                |
| 9. `Flash operations still work`   | lit le premier secteur du fichier (commande READ_SECTOR)                                          | la réponse fait 256 octets ; l'identifiant vaut toujours `0x4C`        |
| 10. `USB stability`                | écrit dix fois au début de la zone, de `STRESS0` à `STRESS9`, en relisant après chaque écriture   | chaque texte relu est celui qui vient d'être écrit                     |

Le programme s'arrête sans résumé, sur une erreur, dans ces cas :

- `OSError: busy timeout` : le DAPLink est resté occupé plus de 2 secondes. Cela arrive au test 5 quand le fichier est gros : son effacement dure alors plus que la pause d'une seconde et les 2 secondes d'attente du programme. Le DAPLink termine quand même l'effacement ; au lancement suivant, le fichier est vide et son effacement est court ;
- une autre `OSError` : un échange sur le bus I²C a échoué, ou le STM32F103 ne répond pas, dès la ligne `WHO_AM_I`.

Dans tous les cas, la zone garde ce que le dernier test y a laissé.

**Avant de le lancer, vérifier le firmware** : contrairement au croquis Arduino, l'exemple ne vérifie pas que le firmware DAPLink a la zone de configuration. Or les anciens firmwares, qui n'en ont pas, se bloquent sur les commandes de configuration (voir [DAPLink — DaplinkBridge](/docs/software/daplink#daplinkbridge)). Sur une carte au firmware ancien, le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) avant de lancer l'exemple ; `bridge.has_config_zone()` dit si la zone est là.

```python file=.external/micropython-steami-lib/lib/daplink_flash/examples/config_zone.py confirm="Efface toute la zone de configuration de la carte (code de révision, nom, calibrations, compteur de démarrages) et y laisse des données de test, puis efface tout le contenu du fichier du disque USB, sans rien demander. L'effacement est définitif"

```

**Comment ça marche** : c'est l'équivalent du croquis Arduino [config_zone](../../arduino/exemples/daplink-flash#config_zone), avec les mêmes tests. Le programme n'utilise ni le driver `DaplinkFlash` ni les fonctions `clear_config()`, `write_config()` et `read_config()` du pont : il parle lui-même au DAPLink avec les fonctions `readfrom_mem()`, `writeto_mem()`, `writeto()` et `readfrom()` de `I2C(1)`, pour vérifier le firmware et non le driver. Ses propres fonctions `clear_config()`, `write_config()` et `read_config()` envoient CLEAR_CONFIG (`0x32`), WRITE_CONFIG (`0x30`) et READ_CONFIG (`0x31`), et `clear_flash()` envoie CLEAR_FLASH (`0x10`), sans vérifier le fichier ensuite. Le protocole est décrit sur la page [DAPLink](/docs/software/daplink#protocole-i2c).

- Une écriture part en une trame de 32 octets : la commande, la position sur deux octets, le nombre d'octets, puis 28 octets au plus, complétés par des zéros. Plus de 28 octets lèvent une `ValueError` avant tout envoi.
- Une lecture envoie la position sur deux octets, attend 100 ms, puis lit les 256 octets que le DAPLink a préparés à partir de cette position.
- Avant chaque commande, `wait_busy()` attend que le DAPLink ne soit plus occupé, en relisant le registre d'état toutes les 10 ms, 200 fois au plus : 2 secondes.

La fonction `check()` écrit `PASS` ou `FAIL` et compte les résultats dans `passed` et `failed`.

**Après une série complète** : la zone ne contient plus que des données de test, qui commencent par `STRESS9` et ne sont pas du texte JSON. `SteamiConfig` ne peut plus la lire, les outils de calibration la refusent, et la couche `steami` ne trouve plus de code de révision ni de calibration au démarrage. Vider la zone avec l'outil `erase_config.py` (voir [Effacer la zone de configuration](../stockage#effacer-la-zone-de-configuration)), puis réécrire le code de révision et refaire les calibrations (voir [Modifier la configuration](../stockage#modifier-la-configuration) et [Les calibrations des capteurs](../stockage#les-calibrations-des-capteurs)), ou réécrire la sauvegarde de la zone.
