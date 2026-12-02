---
title: Exemples DAPLINK_FLASH
sidebar_label: DAPLINK_FLASH (fichier sur le lecteur USB)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

# Exemples DAPLINK_FLASH : fichier sur le lecteur USB

Le DAPLink est le second microcontrôleur de la carte, un STM32F103 : c'est lui qui fait apparaître le lecteur **STEAMI** sur l'ordinateur et qui transmet les programmes au microcontrôleur principal. Il garde aussi **un fichier** dans une mémoire flash externe de 8 Mo, la W25Q64, et le montre sur le lecteur **STEAMI** comme un fichier ordinaire. Un programme Arduino peut écrire dans ce fichier et le relire : c'est un moyen simple d'enregistrer des mesures et de les récupérer ensuite sur l'ordinateur, sans câble série ni carte SD.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Le programme Arduino tourne sur le microcontrôleur principal, le STM32WB55, qui n'est pas relié à cette mémoire : elle est branchée au STM32F103. Le programme ne touche donc jamais la mémoire lui-même. Il envoie des commandes au DAPLink par le [bus I²C interne](../installation#le-bus-ic-interne) de la carte, à l'adresse `0x3B` (ajouter des octets à la fin du fichier, lire un bloc du fichier…), et c'est le DAPLink qui lit ou écrit la flash. Le protocole et ses commandes sont décrits sur la page [DAPLink](/docs/software/daplink), la mémoire sur la page [Flash W25Q64](/docs/hardware/main-components/w25q64).

Le DAPLink (STM32F103) équipe les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Dans le dossier de conception, la mémoire W25Q64 est reliée au STM32F103 (voir [Conception — Communication](/docs/design/communication)) et le bus I²C interne est partagé entre le STM32WB55 et le STM32F103 (voir [Conception — MCU et stockage](/docs/design/mcu-storage)). Le raccordement du STM32F103 à ce bus figure toutefois dans la description de l'indice B du circuit imprimé (« F103->I2C1&SPI2 », voir [Indices du circuit imprimé](/docs/hardware/revisions#indices-du-circuit-imprimé)), alors que les cartes V1a utilisent un circuit imprimé de la série A (A, A1 ou A2) : sa présence sur la V1a n'est donc pas établie. Les exemples de cette page ont été écrits pour la V1c, et data_logger a été essayé sur une V1c ; ils devraient aussi marcher sur la V1b, sans que cela ait été vérifié. La relecture du fichier par le programme demande toutefois un firmware DAPLink récent (voir [data_logger](#data_logger)), et config_zone un firmware qui a la zone de configuration.

Ces exemples sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → DAPLINK_FLASH** de l'Arduino IDE. Ils écrivent leurs messages en anglais, sur le moniteur série à 115200 bauds. Ils n'utilisent pas l'écran : il garde l'image laissée par le programme précédent, ce n'est pas une panne. La section [Fichier sur le disque USB](../stockage#fichier-sur-le-disque-usb) de la page Stockage donne un programme plus court qui écrit dans le même fichier, et les règles à connaître sur son nom, sa mise à jour sur le lecteur et son effacement.

[flash_info](#flash_info) ne fait que lire : il affiche ce que le DAPLink dit du fichier. Deux exemples **ajoutent des lignes** au fichier sans effacer les précédentes : [data_logger](#data_logger), qui enregistre une mesure toutes les 10 secondes, et [read_back](#read_back), qui ajoute chaque ligne envoyée par le moniteur série et la relit pour la vérifier. Deux exemples **renomment le fichier et l'effacent à chaque démarrage** avant d'y écrire : [write_csv](#write_csv), quatre lignes fixes dans **DATA.CSV**, et [sensor_log](#sensor_log), 200 lignes de mesures simulées dans **SENSORS.CSV**, dont il calcule ensuite les statistiques. [gated_clear_flash](#gated_clear_flash) **efface le fichier**, mais seulement après l'envoi du mot `ERASE`. Le dernier, [config_zone](#config_zone), teste les commandes de la zone de configuration du DAPLink : il **efface cette zone**, où sont gardées les informations de la carte et les calibrations de ses capteurs, y laisse des données de test, et efface aussi le fichier.

## Le driver en bref

Le fichier se pilote avec deux classes de la bibliothèque STeaMi, l'une posée sur l'autre :

- `SteamiDaplinkBridge bridge(Steami.wire());` crée le **pont** : la liaison I²C avec le DAPLink, à l'adresse `0x3B`. Il sait envoyer une commande, attendre que le DAPLink ait fini (registre d'état) et lire son registre d'erreur. Il sert aussi au driver `SteamiConfig`, qui lit la zone de configuration du DAPLink, et lit lui-même la release du firmware DAPLink (voir [Exemples DAPLINK_BRIDGE](./daplink-bridge)).
- `SteamiDaplinkFlash flash(bridge);` crée le driver du fichier, qui passe par ce pont.

L'exemple [data_logger](#data_logger) utilise cinq fonctions du driver `SteamiDaplinkFlash` :

- `begin()` vérifie que le DAPLink répond sur le bus I²C et que son identifiant vaut `0x4C`. Elle ne vérifie ni la mémoire ni la version du firmware. Si le DAPLink ne répond pas ou ne donne pas cet identifiant, elle renvoie `false` et l'exemple écrit `DAPLink bridge not found.` puis ne fait plus rien.
- `getFilename(name)` demande au DAPLink le nom du fichier, au format 8.3 des clés USB : 8 caractères au plus pour le nom, 3 pour l'extension. Elle les range dans `name.name` et `name.ext`, sans les espaces de remplissage. Elle renvoie `false` si aucun nom n'a jamais été donné (la zone du nom est vide) ou si le DAPLink ne répond pas.
- `setFilename("LOG", "CSV")` donne un nom au fichier. Le driver passe les lettres en majuscules et refuse un nom trop long ou contenant un caractère interdit (`.`, `,`, `:`, `*`, `?`…). Après l'envoi, il relit le nom pour vérifier qu'il a bien été enregistré, et renvoie `false` sinon. Changer le nom n'efface pas le contenu.
- `read(content, sizeof(content))` relit le fichier depuis son début, par blocs de 256 octets appelés **secteurs** : une commande de lecture par secteur, avec une attente de 100 ms pour laisser le DAPLink préparer sa réponse. Elle s'arrête à la fin du fichier ou quand le tableau est plein (ici 1024 octets), et renvoie le nombre d'octets lus. Le texte lu n'est pas terminé par un caractère nul : l'exemple l'affiche avec `Serial.write(content, length)`, qui prend la longueur.
- `writeLine(text)` ajoute `text` puis un retour à la ligne à la **fin** du fichier. Le texte part en morceaux de 30 octets au plus, un par commande d'écriture, et le driver attend après chacun que le DAPLink l'ait écrit. Elle renvoie le nombre d'octets écrits, retour à la ligne compris ; au premier refus du DAPLink (fichier plein, par exemple), elle s'arrête et renvoie moins.

Les autres exemples se servent aussi de ces fonctions :

- `write(text)` ajoute `text` à la fin du fichier, sans retour à la ligne, par morceaux de 30 octets comme `writeLine()`, qui l'appelle deux fois : pour le texte, puis pour le retour à la ligne. Elle s'arrête avant un octet `0xFF`, qui ne peut pas être stocké, et renvoie le nombre d'octets écrits.
- `clearFlash()` efface le contenu du fichier et garde son nom. Le DAPLink efface la mémoire par blocs de 64 Ko jusqu'à la fin du fichier, et ne fait rien d'autre pendant ce temps : de moins d'une seconde pour un petit fichier à une vingtaine de secondes pour une mémoire pleine. Le driver attend la fin, 5 minutes au plus, puis relit le premier secteur : `clearFlash()` ne renvoie `true` que si ce secteur commence par `0xFF`, c'est-à-dire si le fichier est vide. Avec un firmware trop ancien pour relire le fichier (voir [data_logger](#data_logger)), elle renvoie donc `false`, même quand l'effacement a eu lieu.
- `readSector(n, sector)` lit le secteur numéro `n` du fichier, 256 octets, avec la même attente de 100 ms que `read()`. Elle renvoie `false` si le DAPLink ne répond pas ou refuse la lecture, comme le font les anciens firmwares. Contrairement à `read()`, elle ne s'arrête pas à la fin du fichier : les exemples qui l'appellent cherchent eux-mêmes le premier `0xFF`.
- `deviceId()`, `busy()`, `readError(error)` et `hasConfigZone()` appartiennent au pont : elles lisent l'identifiant du DAPLink, son bit BUSY, son registre d'erreur (ce qui le remet à 0) et la présence de la zone de configuration. Elles sont décrites avec les [exemples DAPLINK_BRIDGE](./daplink-bridge#le-driver-en-bref).
- config_zone appelle aussi les fonctions brutes du pont : `waitReady(ms)` attend que le DAPLink ne soit plus occupé, `ms` millisecondes au plus ; `sendCommand(commande, arguments, nombre)` envoie une commande suivie de ses octets d'arguments ; `readResponse(tableau, nombre)` lit la réponse qu'une commande de lecture a préparée. Ces fonctions ne vérifient rien d'autre : c'est au programme d'envoyer les bons octets.

Deux propriétés de la mémoire expliquent le fonctionnement du fichier :

- Une flash effacée contient des octets `0xFF`, et le fichier s'arrête au premier `0xFF`. C'est ainsi que le DAPLink trouve la fin du fichier : avant chaque ajout, il la cherche en parcourant la mémoire, ce qui prend quelques secondes quand le fichier est presque plein. Pour la même raison, le fichier ne peut pas contenir l'octet `0xFF` ; le texte, lui, n'en contient jamais.
- Une flash ne se réécrit pas comme une mémoire vive : un octet déjà écrit ne peut plus être modifié sans effacer d'abord tout un bloc de la mémoire. Le DAPLink ne permet donc que deux façons de modifier le fichier, et le driver n'en propose pas d'autre : l'ajout à la fin (`write()`, `writeLine()`) et l'effacement complet, `clearFlash()`, que data_logger n'appelle pas. Le fichier peut atteindre 8 384 512 octets : les 8 Mo de la mémoire, moins les 4 derniers Ko, qui gardent le nom.

## flash_info {#flash_info}

**Ce qu'on observe** : au démarrage, le programme écrit une seule fois dans la console ce que le DAPLink dit du fichier, une information par ligne, puis ne fait plus rien. D'après le code de l'exemple, sur une carte dont le fichier s'appelle **LOG.CSV** et contient 1200 octets, avec un firmware DAPLink récent :

```text
=== DAPLink flash info ===
WHO_AM_I:    0x4C
Busy:        no
Error:       0x00
Config zone: yes
Filename:    LOG.CSV
Capacity:    8384512 bytes
Length:      1200 bytes
```

La dernière ligne arrive quelques secondes après les autres : pour mesurer le fichier, le programme en relit le début. Il ne parcourt que les 40 premiers secteurs, soit 10 240 octets, en 8 secondes environ : pour un fichier plus long, la ligne devient `Length:      more than 10240 bytes`. Un fichier vide donne `Length:      0 bytes (empty file)`. Si la console reste vide, appuyer sur le bouton Reset de la carte.

Les autres messages possibles :

- `DAPLink bridge not found (WHO_AM_I 0x00, expected 0x4C).` : le STM32F103 n'a pas répondu sur le bus I²C, ou pas avec l'identifiant attendu, qui s'affiche à la place de `0x00`. Le programme s'arrête là ;
- `Filename:    (no name set)` : le fichier n'a jamais reçu de nom ;
- `Config zone: no (older firmware, reads may fail)` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test. Un tel firmware refuse en général aussi la lecture du fichier, et la dernière ligne devient `Length:      (read failed: this firmware cannot read the file)`. Le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware).

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/flash_info/flash_info.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme prévoit d'attendre la console série 2 secondes au plus (voir [bridge_info](./daplink-bridge#bridge_info)), puis `flash.begin()` vérifie que le DAPLink répond. En cas d'échec, `bridge.deviceId()` relit l'identifiant pour l'afficher. La fonction `printHex()` de l'exemple écrit un octet en hexadécimal sur deux chiffres, précédé de `0x`.

`bridge.busy()` donne la ligne `Busy:`. `bridge.readError()` lit le registre d'erreur, ce qui le remet à 0 : pour chaque bit à 1, le programme ajoute `bad-parameter` (bit 0), `bad-filename` (bit 1, nom refusé), `file-full` (bit 2, fichier plein) ou `command-failed` (bit 7). Le firmware efface ce bit 7 à chaque nouvelle commande, lectures de registre comprises : la ligne affiche donc en général `0x00`. `bridge.hasConfigZone()` fait le test décrit dans [Le driver en bref](#le-driver-en-bref) : il lit au plus le registre d'état et le premier secteur du fichier, et n'envoie aucune commande de configuration. `getFilename()` donne le nom. La capacité est la constante `DAPLINK_FLASH_FILE_SIZE` du driver, et non une valeur lue sur la carte.

La fonction `scanFileLength()` de l'exemple lit ensuite les secteurs un par un avec `readSector()` et compte les octets jusqu'au premier `0xFF`, la fin du fichier. Chaque lecture prend environ 0,2 seconde : parcourir une mémoire pleine demanderait près de deux heures, d'où la limite de `SCAN_SECTORS` secteurs (40). Pour mesurer plus loin, augmenter cette constante. Le programme ne fait que lire : rien n'est écrit dans la flash externe ni dans la zone de configuration.

<EssayerExemple id="DAPLINK_FLASH/flash_info" />

## data_logger {#data_logger}

**Ce qu'on observe** : quand le fichier a déjà un nom, la console commence par l'afficher. Elle recopie ensuite le début du fichier, puis écrit une ligne `Logged: …` tout de suite, et une autre toutes les 10 secondes environ : le nombre de secondes depuis le démarrage du programme, puis la valeur lue sur l'entrée analogique `A0`. Chacune de ces lignes est ajoutée au fichier du lecteur **STEAMI**. Sur une V1c dont le fichier s'appelait déjà `MESURES.CSV` et dont le programme a relu 0 octet, sans rien de branché sur la broche, la console a écrit par exemple `File: MESURES.CSV`, puis `Current content (first 0 bytes):` suivi d'une ligne vide, puis `Logged: 0,363`. Le fichier a gardé son nom : l'exemple ne l'appelle **LOG.CSV** que s'il n'en a pas encore, et dans ce cas la ligne `File: …` n'apparaît pas.

Quand le fichier contient déjà des lignes, la console en recopie le début (1024 octets au plus) : à chaque nouveau démarrage, on y retrouve le début du relevé, c'est-à-dire l'en-tête et les premières lignes enregistrées. Dès que le fichier dépasse 1024 octets, ce ne sont donc plus les lignes les plus récentes qui s'affichent. `first 0 bytes` signifie que le fichier est vide, ou que le firmware DAPLink est trop ancien pour le relire (voir plus bas).

**Matériel** : pour que la deuxième colonne ait un sens, un capteur analogique (par exemple une photorésistance montée en pont diviseur entre 3,3 V et GND) relié à la broche **P3** du connecteur de bord, qui n'a pas de pastille crocodile : il faut un adaptateur pour connecteur de type micro:bit (voir [Broches du connecteur de bord](/docs/hardware/pin-mapping/edge-connector)). Sans rien de branché, l'exemple fonctionne aussi, mais la broche est en l'air et la valeur enregistrée n'a pas de signification.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/data_logger/data_logger.ino

```

**Comment ça marche** : `setup()` prépare le fichier en trois temps.

1. **Le nom.** `getFilename()` demande le nom actuel. S'il existe, l'exemple le garde et l'affiche ; sinon, c'est-à-dire si la zone du nom est encore effacée, `setFilename("LOG", "CSV")` nomme le fichier **LOG.CSV**. L'exemple ne renomme donc jamais un fichier qui a déjà un nom : si un autre programme l'a appelé, par exemple, `MESURES.CSV` (le nom que donne le programme de la section [Fichier sur le disque USB](../stockage#fichier-sur-le-disque-usb)), les lignes s'ajoutent à ce fichier-là, sous ce nom. Si le nommage échoue, l'exemple écrit `Could not name the file.` et ne fait plus rien.
2. **La relecture.** `read()` lit au plus les 1024 premiers octets du fichier, soit quatre secteurs, et l'exemple les recopie sur la console.
3. **L'en-tête.** Si le fichier est vide (0 octet lu), l'exemple écrit la ligne d'en-tête `seconds,light`, les noms des deux colonnes du fichier CSV. Si le fichier contient déjà des lignes, il n'écrit pas d'en-tête et les nouvelles lignes s'ajoutent à la suite.

Ensuite, `loop()` fabrique une ligne `secondes,valeur` avec `snprintf()` : `millis() / 1000` donne le temps écoulé depuis le démarrage du programme, en secondes, et `analogRead(A0)` la tension de la broche : l'exemple ne change pas la résolution du convertisseur, donc avec la résolution par défaut de 10 bits, un nombre de 0 à 1023, proportionnel à la tension entre 0 V et la tension de référence de la carte (3,3 V attendus). Sur la carte STeaMi, `A0` est la broche **P3** du connecteur de bord : malgré le nom de la colonne, `light`, la carte ne mesure ici aucune lumière par elle-même. `writeLine()` ajoute la ligne au fichier. L'exemple compare le nombre d'octets écrits à la longueur de la ligne plus un (le retour à la ligne) : s'ils sont égaux, il écrit `Logged: …`, sinon `Write failed (flash full?).`. Puis `delay(10000)` attend 10 secondes. Comme chaque écriture attend le DAPLink, l'intervalle entre deux lignes est un peu plus long que 10 secondes.

À chaque démarrage, le compteur de secondes repart de 0, mais aucun nouvel en-tête n'est écrit : dans le fichier, une nouvelle série se reconnaît à ce retour à 0. L'exemple n'efface jamais le fichier. Tant qu'il reste sur la carte, chaque mise sous tension ajoute des lignes ; à environ une dizaine d'octets toutes les 10 secondes, il faudrait plusieurs mois de fonctionnement continu pour remplir la mémoire. Pour repartir d'un fichier vide, un programme doit appeler `flash.clearFlash()` (voir [Fichier sur le disque USB](../stockage#fichier-sur-le-disque-usb)) : l'exemple [gated_clear_flash](#gated_clear_flash) le fait après confirmation.

**Avec un ancien firmware DAPLink** : le driver demande chaque secteur par un numéro sur deux octets, que les anciens firmwares refusent (ils attendent un seul octet). Avec un tel firmware, `read()` renvoie 0 : la console affiche `Current content (first 0 bytes):` à chaque démarrage, et l'exemple réécrit l'en-tête `seconds,light` dans le fichier à chaque fois. La page [Stockage](../stockage#fichier-sur-le-disque-usb) indique la version de firmware nécessaire, et la page [DAPLink](/docs/software/daplink#mise-à-jour-du-firmware) comment le mettre à jour.

:::info Le fichier du relevé sur le lecteur STEAMI

**Où le trouver.** Le fichier apparaît sur le lecteur **STEAMI**, le même que celui où l'on glisse les fichiers `.bin`. Il garde le nom qu'il avait déjà, par exemple **MESURES.CSV** : l'exemple ne le renomme pas. Il ne s'appelle **LOG.CSV** que s'il n'avait pas encore de nom au démarrage de l'exemple.

**Comment le lire.** Le lecteur montre le fichier tel qu'il était au démarrage du DAPLink : les lignes ajoutées depuis n'y apparaissent pas tout de suite. Pour les voir, débrancher le câble USB, et aussi la batterie si elle est branchée (elle garde le DAPLink alimenté), puis rebrancher. Le bouton Reset ne suffit pas. Le rebranchement redémarre aussi l'exemple, qui reprend l'enregistrement. Le fichier s'ouvre ensuite avec un éditeur de texte ou un tableur ; selon les réglages régionaux, le tableur peut demander de préciser que le séparateur des colonnes est la virgule.

**Ce qu'il contient.** Du texte, une mesure par ligne, les deux valeurs séparées par une virgule :

```text
seconds,light
0,517
10,522
20,519
0,520
10,518
```

La première ligne est l'en-tête, écrite quand le fichier était vide. Chaque ligne suivante donne le nombre de secondes depuis le démarrage du programme et la valeur lue sur `A0` (broche P3), de 0 à 1023. Le retour du compteur à une petite valeur, ici de `20` à `0`, marque un nouveau démarrage de la carte. Les valeurs de cet extrait sont données pour l'exemple.

:::

<EssayerExemple
  id="DAPLINK_FLASH/data_logger"
  confirmation="Nomme le fichier du disque USB de la carte LOG.CSV s'il n'a pas encore de nom, puis y ajoute une ligne toutes les 10 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## read_back {#read_back}

**Ce qu'on observe** : au démarrage, le programme écrit le nom du fichier, puis son contenu entre deux lignes `----`, puis sa longueur. Il attend ensuite des lignes de texte : chaque ligne envoyée par le moniteur série est ajoutée au fichier, relue dans la flash et comparée au texte envoyé. D'après le code de l'exemple, sur une carte dont le fichier **NOTES.TXT** ne contient que la ligne `hello`, puis après l'envoi de la ligne `test 1` :

```text
File: NOTES.TXT
----
hello
----
6 bytes

Type a line and press Enter to append it to the file.
Read back: test 1
Match.
```

L'affichage du contenu prend du temps : environ 0,2 seconde par bloc de 256 octets, et jusqu'à 13 secondes pour les 16 premiers Ko, la limite du programme. Un fichier vide donne `0 bytes (empty file)`.

Les autres messages possibles :

- `File: (no name set)` : le fichier n'a pas encore de nom ; le programme l'appellera **NOTES.TXT** avant d'y ajouter la première ligne ;
- `Read failed (DAPLink firmware older than March 2026?).` puis `Typing lines is disabled.` : le DAPLink a refusé la lecture du fichier, en général parce que son firmware est trop ancien ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware). Le programme s'arrête sans rien écrire ;
- `(stopped after 16384 bytes: the end of the file was not reached)` puis `Typing lines is disabled.` : le fichier dépasse 16 Ko. Le programme n'en connaît pas la fin, ne pourrait pas retrouver les octets ajoutés pour les relire, et s'arrête sans rien écrire ;
- `Only 3 of 7 bytes appended (flash full, or a 0xFF byte).` : le DAPLink n'a accepté qu'une partie de la ligne, par exemple parce que le fichier est plein. Si une partie a été écrite, elle est relue comme une ligne complète ;
- `Read back failed.` : la relecture a échoué, mais la ligne a été ajoutée ;
- `MISMATCH.` à la place de `Match.` : les octets relus ne sont pas ceux qui ont été envoyés ;
- `DAPLink bridge not found.` : le STM32F103 n'a pas répondu sur le bus I²C ; le programme s'arrête là.

**Envoyer des lignes** : la console de cette page ne fait qu'afficher ce que la carte écrit. Pour envoyer une ligne, utiliser un moniteur série, par exemple celui de l'Arduino IDE, à 115200 bauds, avec une fin de ligne (par exemple l'option « Nouvelle ligne ») : sans fin de ligne, le programme attend la suite et n'écrit rien. Avant d'ouvrir le moniteur série, quitter cette page pour une page sans exemple à essayer : la page libère alors la carte, et les deux ne la lisent pas en même temps. Si le contenu du fichier a défilé avant l'ouverture du moniteur série, la carte attend quand même les lignes.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/read_back/read_back.ino

```

**Comment ça marche** : `setup()` affiche le nom avec `getFilename()`. La fonction `dumpFile()` de l'exemple lit ensuite le fichier secteur par secteur avec `readSector()` et recopie chaque octet sur la console jusqu'au premier `0xFF`, au plus `DUMP_SECTORS` secteurs (64). Elle compte au passage les octets dans `fileLength` : c'est la position où le DAPLink ajoutera la prochaine ligne. Si elle trouve la fin du fichier, `ready` passe à `true` et `loop()` accepte les lignes ; sinon, `loop()` ne fait rien.

`loop()` lit les caractères reçus par `Serial`. Un retour chariot ou un saut de ligne termine la ligne, et une ligne vide est ignorée : les options « Retour chariot » et « Les deux, NL et CR » conviennent donc aussi. Une ligne garde ses 64 premiers caractères (`LINE_MAX`) : les suivants sont perdus.

La fonction `appendAndCheck()` de l'exemple vérifie d'abord le nom : si `getFilename()` n'en trouve pas, `setFilename("NOTES", "TXT")` nomme le fichier. `writeLine()` ajoute ensuite la ligne et son retour à la ligne. La fonction `readBack()` relit les octets qui viennent d'être écrits, à partir de la position `fileLength`, dans le secteur où ils se trouvent, ou dans deux secteurs quand la ligne chevauche une limite de 256 octets. `memcmp()` les compare à la ligne attendue, retour à la ligne compris. `fileLength` avance du nombre d'octets écrits, même si la relecture échoue.

Le programme n'efface jamais rien : il ne fait qu'ajouter les lignes envoyées, à la suite de celles de [data_logger](#data_logger) ou d'un autre programme, puisque le fichier est le même. Le lecteur **STEAMI** ne montre les nouvelles lignes qu'après un débranchement de la carte (voir l'encadré « Le fichier du relevé sur le lecteur STEAMI » de [data_logger](#data_logger)).

<EssayerExemple
  id="DAPLINK_FLASH/read_back"
  confirmation="Ajoute au fichier du disque USB de la carte chaque ligne envoyée par le moniteur série, dans la mémoire flash externe, et nomme ce fichier NOTES.TXT s'il n'a pas encore de nom. Les lignes déjà écrites restent."
/>

## write_csv {#write_csv}

:::warning Cet exemple efface le fichier à chaque démarrage

À chaque démarrage (téléversement, bouton Reset, rebranchement), il renomme le fichier du lecteur **STEAMI** en **DATA.CSV** et **efface tout son contenu**, par exemple un relevé de [data_logger](#data_logger), avant d'y écrire ses quatre lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : au démarrage, le programme nomme et efface le fichier, y écrit quatre lignes fixes, puis le relit et le recopie dans la console. Il ne fait plus rien ensuite. D'après le code de l'exemple :

```text
WHO_AM_I: 0x4C
Flash erased.
Data written.
File content:
temperature;humidity;pressure
25.3;48.2;1013.5
25.5;47.8;1013.4
25.4;48.0;1013.6
```

`Flash erased.` peut se faire attendre : l'effacement dure de moins d'une seconde à une vingtaine de secondes selon la taille de l'ancien fichier. Après un débranchement puis un rebranchement de la carte, le lecteur **STEAMI** montre le fichier **DATA.CSV** avec ces quatre lignes : l'en-tête, puis trois relevés de température, d'humidité et de pression. Ces valeurs sont écrites dans le programme : elles ne viennent d'aucun capteur. Le rebranchement relance l'exemple, qui efface le fichier et le réécrit à l'identique.

Le programme s'arrête plus tôt dans ces cas :

- `DAPLink bridge not found.` : le STM32F103 n'a pas répondu sur le bus I²C ; rien n'est modifié ;
- `Could not name the file.` : le nouveau nom n'a pas été enregistré ; le programme s'arrête avant d'effacer ;
- `Erase failed: the file does not read empty.` : après l'effacement, le premier secteur du fichier n'est pas vide, ou n'a pas pu être relu. Avec un firmware DAPLink trop ancien pour relire le fichier, ce message s'affiche à chaque fois, même quand le fichier a été renommé et effacé ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) ;
- `Write failed (flash full?).` : le DAPLink a refusé une partie d'une ligne.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/write_csv/write_csv.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Les quatre lignes sont dans le tableau `LINES`. Le programme appelle d'abord `setFilename("DATA", "CSV")`, qui renomme le fichier quel que soit son ancien nom, puis `clearFlash()`, qui efface son contenu. Il ajoute ensuite chaque ligne avec `writeLine()` et compare, comme [data_logger](#data_logger), le nombre d'octets écrits à la longueur de la ligne plus un. Enfin, `read(content, sizeof(content))` relit au plus 256 octets, un secteur, et `Serial.write(content, length)` les recopie : les quatre lignes en font 81.

Les colonnes sont séparées par des points-virgules, et non par des virgules comme dans [data_logger](#data_logger), et les nombres ont un point décimal. Selon ses réglages régionaux, le tableur peut demander de préciser ces deux séparateurs à l'ouverture du fichier.

<EssayerExemple
  id="DAPLINK_FLASH/write_csv"
  confirmation="Renomme le fichier du disque USB de la carte en DATA.CSV, efface tout son contenu dans la mémoire flash externe puis y écrit quatre lignes, à chaque démarrage du programme. L'ancien contenu est perdu."
/>

## sensor_log {#sensor_log}

:::warning Cet exemple efface le fichier à chaque démarrage

À chaque démarrage (téléversement, bouton Reset, rebranchement), il renomme le fichier du lecteur **STEAMI** en **SENSORS.CSV** et **efface tout son contenu**, par exemple un relevé de [data_logger](#data_logger), avant d'y écrire ses 200 lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : d'après le code de l'exemple, la console écrit d'abord :

```text
DAPLink Flash WHO_AM_I: 0x4C
Writing 200 rows to SENSORS.CSV ...
```

puis plus rien pendant une minute environ : le programme efface le fichier, puis y écrit une ligne d'en-tête et 200 lignes de mesures simulées. Chaque ajout prend environ 0,2 seconde, un peu plus à mesure que le fichier grandit, car le DAPLink cherche la fin du fichier avant chaque ajout. Viennent ensuite `Write complete.` et `Reading back...`, puis, quelques secondes plus tard, `Read 200 data rows.` et le tableau `=== Statistics (200 rows) ===` : pour la température (`Temp (C)`), l'humidité (`Hum (%)`) et la pression (`Pres (hPa)`), la plus petite valeur, la moyenne et la plus grande, avec une décimale. La dernière ligne donne la taille du fichier, `File size: 4095 bytes` d'après le code. Le programme ne fait plus rien ensuite.

Les valeurs ne viennent d'aucun capteur : un générateur pseudo-aléatoire les tire entre 20 et 30 °C pour la température, 30 et 70 % pour l'humidité, 990 et 1040 hPa pour la pression. Comme il part toujours de la même valeur, chaque démarrage écrit les mêmes lignes et affiche les mêmes statistiques. Après un débranchement puis un rebranchement de la carte, le fichier **SENSORS.CSV** apparaît sur le lecteur **STEAMI** : l'en-tête `row;temperature;humidity;pressure`, puis une ligne par mesure, avec son numéro (de 0 à 199) et les trois valeurs, séparés par des points-virgules. Le rebranchement relance l'exemple, qui efface le fichier et le réécrit.

Les messages `DAPLink bridge not found.`, `Could not name the file.`, `Erase failed: the file does not read empty.` et `Write failed (flash full?).` ont le même sens que pour [write_csv](#write_csv), et le programme s'arrête de même. `No data row to compute statistics on.` signifie qu'aucune ligne de mesure n'a pu être relue.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/sensor_log/sensor_log.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le nom vient des constantes `FILENAME` et `EXT`, le nombre de lignes de `NUM_ROWS`. Après `setFilename()` et `clearFlash()`, comme [write_csv](#write_csv), le programme écrit l'en-tête avec `writeLine()`.

Pour chaque ligne, la fonction `nextSeed()` de l'exemple donne trois nombres pseudo-aléatoires : un générateur congruentiel linéaire, `seed = (seed × 1103515245 + 12345)` gardé sur 31 bits, qui part de 12345. Le reste de la division par 1000, 4000 ou 5000, divisé par 100, s'ajoute à 20, 30 ou 990. Avec la bibliothèque C par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres à virgule : `dtostrf()` les met en texte avec une décimale, puis `snprintf()` assemble la ligne, retour à la ligne compris. Le programme l'envoie avec `write()`, en une seule commande, alors que `writeLine()` en aurait envoyé deux.

`read(content, sizeof(content) - 1)` relit ensuite tout le fichier dans le tableau `content` de 5120 octets, qui garde une place pour le caractère nul de fin : 4095 octets, en 16 secteurs. Le programme découpe ce texte aux retours à la ligne, saute l'en-tête, et la fonction `parseRow()` découpe chaque ligne aux points-virgules. Elle refuse une ligne qui n'a pas exactement quatre champs et convertit les trois valeurs avec `strtof()`. Le programme garde pour chaque colonne la plus petite valeur, la plus grande et la somme, d'où la moyenne. La fonction `printStatLine()` écrit chaque ligne du tableau avec `dtostrf()`, sur 7 caractères et une décimale.

<EssayerExemple
  id="DAPLINK_FLASH/sensor_log"
  confirmation="Renomme le fichier du disque USB de la carte en SENSORS.CSV, efface tout son contenu dans la mémoire flash externe puis y écrit 201 lignes de valeurs simulées, à chaque démarrage du programme. L'ancien contenu est perdu."
/>

## gated_clear_flash {#gated_clear_flash}

:::danger Cet exemple efface le fichier du lecteur USB

Après l'envoi du mot `ERASE` par le moniteur série, il efface **tout le contenu** du fichier du lecteur **STEAMI**, et l'effacement est **définitif**. Le nom du fichier reste. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : au démarrage, le programme écrit le nom et la longueur du fichier, puis attend une ligne. D'après le code de l'exemple, sur une carte dont le fichier **LOG.CSV** contient 1200 octets :

```text
File:   LOG.CSV
Length: 1200 bytes

Type ERASE and press Enter to erase the file. Any other line cancels.
```

La ligne `Length:` arrive quelques secondes après la première : comme [flash_info](#flash_info), le programme ne parcourt que les 40 premiers secteurs du fichier, et écrit `Length: more than 10240 bytes` pour un fichier plus long. La suite dépend de la ligne envoyée :

- `ERASE`, en majuscules et seul sur la ligne : le programme écrit `Erasing... (up to about 20 s for a full flash)`, efface le fichier, puis `Done: the file is empty`, suivi de la durée de l'effacement en millisecondes, et `Unplug and replug the board to update the USB drive.` ;
- toute autre ligne : `Cancelled: nothing was erased.`, et le fichier n'est pas touché.

Dans les deux cas, le programme écrit ensuite `Restart the board to run this sketch again.` et ne lit plus rien. Tant que l'exemple reste sur la carte, chaque démarrage pose de nouveau la question, et rien n'est effacé sans l'envoi de `ERASE`. Dans la console de cette page, qui ne peut rien envoyer, le programme attend donc sans fin.

Le programme s'arrête sans rien effacer ni demander dans ces cas :

- `The file is already empty: nothing to erase.` : le fichier est vide ;
- `Read failed: the file cannot be checked, nothing is erased.` : le DAPLink a refusé la lecture du fichier, en général parce que son firmware est trop ancien ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) ;
- `DAPLink bridge not found.` : le STM32F103 n'a pas répondu sur le bus I²C.

Si l'effacement échoue, le programme écrit `Erase failed: the file does not read empty`, suivi de la durée : le premier secteur du fichier n'est pas vide, ou n'a pas pu être relu.

**Envoyer la ligne** : comme pour [read_back](#read_back), utiliser un moniteur série à 115200 bauds avec une fin de ligne, après avoir quitté cette page pour une page sans exemple à essayer.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/gated_clear_flash/gated_clear_flash.ino

```

**Comment ça marche** : `setup()` affiche le nom avec `getFilename()`, puis mesure le fichier avec la fonction `scanFileLength()`, la même que dans [flash_info](#flash_info). Si le fichier n'est pas vide, il écrit la question et passe `waiting` à `true`.

`loop()` lit les caractères reçus par `Serial` tant que `waiting` vaut `true`. Une ligne se termine par un retour chariot ou un saut de ligne ; une ligne vide, comme la seconde moitié d'une fin de ligne « Les deux, NL et CR », est ignorée. Les 16 premiers caractères d'une ligne sont gardés (`LINE_MAX`), mais tous sont comptés : une ligne plus longue n'est jamais acceptée. À la première ligne, `waiting` repasse à `false`, et `strcmp()` compare la ligne au mot `CONFIRM_WORD`, `ERASE` : la comparaison tient compte des majuscules, et une espace en trop suffit à annuler.

La fonction `erase()` de l'exemple appelle `flash.clearFlash()` et mesure sa durée avec `millis()`. L'effacement va jusqu'à la fin du fichier : environ 0,4 seconde pour un petit fichier, une vingtaine de secondes pour une mémoire pleine. Il garde le nom du fichier, et ne touche pas la zone de configuration, qui se trouve dans la flash interne du STM32F103 et non dans la W25Q64.

<EssayerExemple
  id="DAPLINK_FLASH/gated_clear_flash"
  confirmation="Après l'envoi du mot ERASE par le moniteur série, efface tout le contenu du fichier du disque USB de la carte, dans la mémoire flash externe ; son nom reste. L'effacement est définitif."
/>

## config_zone {#config_zone}

:::danger Cet exemple efface la zone de configuration et le fichier

À chaque démarrage, sans rien demander, il **efface la zone de configuration** du DAPLink, où le driver `SteamiConfig` garde le code de révision de la carte, son nom, les calibrations de ses capteurs et le compteur de démarrages, et y laisse des données de test. Son test 5 **efface aussi tout le contenu du fichier** du lecteur **STEAMI**. Rien ne permet de retrouver ensuite ces données. Avant de le lancer, sauvegarder la zone (voir [Sauvegarder et réécrire la config zone](/docs/software/daplink#sauvegarder-et-réécrire-la-config-zone)) et copier le fichier sur l'ordinateur. Cet exemple sert à vérifier le firmware DAPLink, pas à utiliser la carte.

:::

La zone de configuration fait 1 Ko, dans la flash interne du STM32F103, entre le bootloader et le firmware d'interface du DAPLink, à l'adresse `0x0800BC00` (voir [Architecture flash F103](/docs/software/daplink#architecture-flash-f103)). Elle reste en place quand le firmware d'interface est mis à jour ou quand le fichier est effacé ; son contenu est décrit avec les [exemples STEAMI_CONFIG](./steami-config).

**Ce qu'on observe** : d'après le code de l'exemple, sur une carte dont le firmware DAPLink a la zone de configuration, le programme écrit `WHO_AM_I: 0x4C`, puis passe dix tests. Chacun écrit son titre, par exemple `--- Test 1: Clear config ---`, puis une ligne par vérification, qui commence par `PASS:` si elle réussit et par `FAIL:` sinon, après deux espaces. Un résumé termine la série ; quand tout réussit :

```text
========================================
Results: 21 passed, 0 failed
ALL TESTS PASSED
```

Avec au moins un échec, la dernière ligne devient `SOME TESTS FAILED` : le firmware ne se comporte pas comme prévu. Le programme ne fait plus rien ensuite. Les dix tests :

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

Le programme s'arrête sans résumé dans ces cas :

- `DAPLink bridge not found.` : le STM32F103 n'a pas répondu sur le bus I²C ; rien n'est modifié ;
- `This DAPLink firmware has no config zone: nothing was run.` : le firmware DAPLink n'a pas de zone de configuration, ou n'a pas répondu clairement au test ; aucune commande n'est envoyée, car ces firmwares se bloquent sur les commandes de configuration. Le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) ;
- `Stopped: busy timeout` : le DAPLink est resté occupé plus de 2 secondes. Cela arrive au test 5 quand le fichier est gros : son effacement dure alors plus que la pause d'une seconde et les 2 secondes d'attente du programme. Le DAPLink termine quand même l'effacement ; au démarrage suivant, le fichier est vide et son effacement est court ;
- `Stopped: I2C write failed` ou `Stopped: I2C read failed` : un échange sur le bus I²C a échoué.

Dans tous les cas, la zone garde ce que le dernier test y a laissé.

```cpp file=.external/arduino-steami/examples/DAPLINK_FLASH/config_zone/config_zone.ino

```

**Comment ça marche** : tout se passe dans `setup()`, et `loop()` est vide. Le programme vérifie le pont avec `bridge.begin()`, puis la présence de la zone avec `bridge.hasConfigZone()`. Il n'utilise ni le driver `SteamiDaplinkFlash`, dont il ne prend que des constantes, ni les fonctions `clearConfig()`, `writeConfig()` et `readConfig()` du pont : il envoie lui-même les commandes du protocole avec `sendCommand()`, pour vérifier le firmware et non le driver. Ses propres fonctions `clearConfig()`, `writeConfig()` et `readConfig()` envoient CLEAR_CONFIG (`0x32`), WRITE_CONFIG (`0x30`) et READ_CONFIG (`0x31`), et `clearFlash()` envoie CLEAR_FLASH (`0x10`), sans vérifier le fichier ensuite. Le protocole est décrit sur la page [DAPLink](/docs/software/daplink#protocole-i2c).

- Une écriture part en une trame de 32 octets : la commande, la position sur deux octets, le nombre d'octets, puis 28 octets au plus, complétés par des zéros. Le firmware n'exécute la commande qu'une fois la trame complète reçue.
- Une lecture envoie la position sur deux octets, attend 100 ms, puis lit avec `readResponse()` les 256 octets que le DAPLink a préparés à partir de cette position.
- Avant chaque commande, `waitBusy()` attend que le DAPLink ne soit plus occupé, 2 secondes au plus (`BUSY_TIMEOUT_MS`). Après la première erreur, la variable `stopped` passe à `true` et les fonctions suivantes ne font plus rien.

La fonction `check()` écrit `PASS` ou `FAIL` et compte les résultats. `allErased()` vérifie qu'une partie du bloc lu ne contient que des `0xFF`, et `holds()` qu'un texte s'y trouve à une position donnée.

**Après une série complète** : la zone ne contient plus que des données de test, qui commencent par `STRESS9` et ne sont pas du texte JSON. `SteamiConfig` ne peut plus la lire, les exemples de calibration la refusent, et la bibliothèque ne trouve plus de code de révision ni de calibration au démarrage (voir [Calibrations](../carte#calibrations)). Téléverser d'abord un autre programme, sinon chaque démarrage recommence les tests, puis [erase_config](./steami-config#erase_config) pour vider la zone. Réécrire ensuite le code de révision (voir [Corriger le code de révision](../carte#corriger-le-code-de-révision)) et refaire les calibrations, ou réécrire la sauvegarde de la zone.

<EssayerExemple
  id="DAPLINK_FLASH/config_zone"
  confirmation="Efface la zone de configuration de la carte (code de révision, nom, calibrations, compteur de démarrages) et y laisse des données de test, puis efface tout le contenu du fichier du disque USB, à chaque démarrage du programme et sans rien demander. L'effacement est définitif."
/>
