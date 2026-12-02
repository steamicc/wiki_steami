---
title: Exemples STEAMI_CONFIG
sidebar_label: STEAMI_CONFIG (zone de configuration)
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

# Exemples STEAMI_CONFIG : zone de configuration du DAPLink

La STeaMi a deux microcontrôleurs : le STM32WB55, qui exécute MicroPython, et le STM32F103, qui exécute le firmware [DAPLink](/docs/software/daplink) et gère la liaison USB avec l'ordinateur. Le firmware DAPLink réserve dans la mémoire flash du STM32F103 une **zone de configuration** de 1 Ko, qui garde des informations propres à chaque carte : son code de révision, son nom, les calibrations de ses capteurs et un compteur de démarrages. Ces informations y sont écrites sous forme de texte JSON, et un programme MicroPython les lit par le [bus I²C interne](/docs/software/micropython/communication#bus-interne-i2c1), avec le driver `steami_config`.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Comme la zone se trouve dans le STM32F103, et non dans le STM32WB55, elle ne change pas quand MicroPython est installé ou mis à jour, ni quand les fichiers de la carte sont effacés (voir [Ce qui survit à une mise à jour](/docs/software/micropython/stockage#ce-qui-survit-à-une-mise-à-jour)). Le STM32F103 est présenté sur la page [STM32F103CBT6 — Microcontrôleur interface](/docs/hardware/main-components/stm32f103), et la façon dont sa mémoire flash est découpée, sur la page [DAPLink](/docs/software/daplink#architecture-flash-f103). La page [Stockage](/docs/software/micropython/stockage#la-zone-de-configuration) explique comment lire et modifier la zone dans un programme.

Le STM32F103 et son firmware DAPLink sont présents sur les trois releases de la carte, **V1c**, **V1b** et **V1a** (voir [Révisions de la carte](/docs/hardware/revisions)). Les exemples accèdent toutefois à la zone par le bus I²C interne : le raccordement du STM32F103 à ce bus n'apparaît qu'à l'indice B du circuit imprimé (voir [Indices du circuit imprimé](/docs/hardware/revisions#indices-du-circuit-imprimé)), et sa présence sur la V1a, dont le circuit imprimé est de la série A, n'est donc pas établie. La zone de configuration dépend aussi de la version du firmware DAPLink : les firmwares plus anciens n'en ont pas, et il faut alors [mettre à jour le firmware](/docs/software/daplink#mise-à-jour-du-firmware). Une zone présente ne contient pas forcément tous les champs : d'après la page [Révisions de la carte](/docs/hardware/revisions#identifier-sa-version), les cartes déjà distribuées n'ont pas encore de code de révision.

Ces exemples sont ceux de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib), dans le dossier <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/steami_config/examples`}><code>lib/steami_config/examples</code></a>, à la version suivie par le wiki. Chacun se lance depuis cette page avec le bouton **Essayer sur la carte** placé sous son code (voir [Essayer sur la carte](/docs/software/micropython/essayer)) : la console s'ouvre sous le programme. Ils écrivent leurs messages en anglais, puis s'arrêtent d'eux-mêmes. Seul calibrate_magnetometer.py se sert de l'écran ; les autres laissent l'image du programme précédent, ce n'est pas une panne. calibrate_temperature.py, calibrate_magnetometer.py, calibrate_microphone.py, populate_demo_config.py et erase_config.py passent par la couche `steami`, qui écrit d'abord une ligne pour dire quelle release elle a reconnue, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`.

[show_config.py](#show_config) ne fait que lire la zone : son bouton le lance sans rien demander. Tous les autres **écrivent dans la zone de configuration**, et leur bouton ouvre d'abord un encart qui dit ce qui sera modifié ; l'exemple n'est lancé qu'après **Lancer quand même** (voir [Programmes qui modifient la carte](/docs/software/micropython/essayer#programmes-qui-modifient-la-carte)) :

- quatre exemples, [calibrate_temperature.py](#calibrate_temperature), [calibrate_accelerometer.py](#calibrate_accelerometer), [calibrate_magnetometer.py](#calibrate_magnetometer) et [calibrate_microphone.py](#calibrate_microphone), mesurent un capteur puis **écrivent sa calibration dans la zone** : elle remplace celle qui y était enregistrée, et reste sur la carte après un redémarrage ou une coupure de l'alimentation. Ils n'enregistrent rien d'une mesure ratée, ni, pour l'accéléromètre et le magnétomètre, d'une carte nettement mal posée ou trop peu tournée. Une mesure seulement faussée peut en revanche être enregistrée : les limites de ces contrôles sont données avec chaque exemple ;
- [boot_counter.py](#boot_counter) ajoute 1 au compteur de démarrages et réécrit la zone ;
- [populate_demo_config.py](#populate_demo_config) **remplace toute la zone** par des valeurs fictives, après une confirmation sur les boutons ;
- le dernier, [erase_config.py](#erase_config), **efface toute la zone** après une confirmation sur les boutons : c'est le moyen de repartir d'une zone que les exemples de calibration refusent.

Lancé depuis cette page, un exemple tourne une seule fois, dans la mémoire vive de la carte, sans y être enregistré (voir [Un programme lancé sans être enregistré](/docs/software/micropython/essayer#un-programme-lancé-sans-être-enregistré)) : il ne recommence pas au démarrage suivant. Ce qu'il a écrit dans la zone, en revanche, reste. Ne pas cliquer sur **Arrêter**, ni appuyer sur le bouton Reset de la carte, ni la débrancher pendant un enregistrement : entre l'effacement de la zone et son écriture, la zone est vide.

## Le driver en bref

Les exemples utilisent deux drivers : `daplink_bridge`, qui parle au STM32F103 par le bus I²C, et `steami_config`, qui lit et écrit la zone de configuration à travers lui.

- `DaplinkBridge(I2C(1))` crée le driver du pont sur le bus I²C interne de la carte, où le STM32F103 répond à l'adresse `0x3B`. `SteamiConfig(bridge)` crée le driver de la zone de configuration, qui passera par ce pont. Créer ces objets ne touche pas la carte : le pont n'est interrogé qu'au premier appel qui lit ou écrit (voir [DaplinkBridge](/docs/software/daplink#daplinkbridge)).
- `bridge.has_config_zone()` renvoie `True` quand le firmware DAPLink a une zone de configuration. Les firmwares qui n'en ont pas se bloquent quand ils reçoivent une commande de la zone : la méthode ne leur en envoie pas, et un programme doit l'appeler avant de lire ou d'écrire la zone. Elle renvoie aussi `False` quand le STM32F103 ne répond pas sur le bus.
- `config.load()` lit le texte de la zone et le décode. Le STM32F103 envoie la zone par blocs de 256 octets, et le driver s'arrête au premier octet `0xFF`, la valeur d'une mémoire flash effacée, qui marque la fin du texte. Une zone vide donne une configuration vide. Un texte qui n'est pas du JSON valide donne aussi une configuration vide, sans erreur. Une erreur de bus lève `OSError`.
- `config.load_strict()` lit la zone comme `load()`, mais lève `ValueError` quand elle ne contient pas un objet JSON valide ; la copie en mémoire reste alors telle qu'elle était.
- `config.is_empty()` renvoie `True` quand la copie en mémoire n'a aucun champ : une zone vide, mais aussi une lecture ratée.
- `board_revision`, `board_name`, `get_boot_count()`, `get_temperature_calibration(capteur)`, `get_magnetometer_calibration()`, `get_accelerometer_calibration()` et `get_microphone_calibration()` ne lisent plus rien sur la carte : elles donnent la copie faite par `load()`. Chacune renvoie la valeur du champ, un dictionnaire pour les calibrations, ou `None` quand le champ n'est pas dans la zone.

Le texte de la zone est court : chaque champ a une clé de quelques lettres. Dans `tc`, chaque capteur a sa propre clé : `mag` pour le LIS2MDL, `ism` pour l'ISM330DL, `hid` pour le WSEN-HIDS, `pad` pour le WSEN-PADS et `bme` pour le BME280. La clé `hts`, lue et écrite sous le nom `hts221`, est une clé historique : d'anciens outils de calibration y rangeaient la calibration du capteur d'humidité à l'adresse `0x5F`, qui est le WSEN-HIDS. Aucune carte STeaMi ne porte de HTS221. Les bibliothèques MicroPython et Arduino lisent et écrivent les mêmes clés : une calibration faite avec l'une sert à l'autre.

| Clé    | Contenu                                                                               | Lecture                            |
| ------ | ------------------------------------------------------------------------------------- | ---------------------------------- |
| `rev`  | code de révision de la carte, un nombre entier                                        | `board_revision`                   |
| `name` | nom de la carte, un texte                                                             | `board_name`                       |
| `bc`   | compteur de démarrages, un entier                                                     | `get_boot_count()`                 |
| `tc`   | calibrations de température, une par capteur : gain `g` et décalage `o`               | `get_temperature_calibration(nom)` |
| `cm`   | calibration du magnétomètre : décalages `hx`, `hy`, `hz` et échelles `sx`, `sy`, `sz` | `get_magnetometer_calibration()`   |
| `ca`   | calibration de l'accéléromètre : décalages `ox`, `oy`, `oz`, en g                     | `get_accelerometer_calibration()`  |
| `mi`   | calibration du microphone : décalage `o` du niveau, en dB                             | `get_microphone_calibration()`     |

Par exemple, une zone qui contient `{"rev":131,"name":"STeaMi-01","tc":{"bme":{"g":1,"o":-0.5}}}` donne un code de révision, un nom et une calibration de température pour le BME280, et rien d'autre. Le format complet est décrit dans [DAPLink — Format JSON de la config zone](/docs/software/daplink#format-json-de-la-config-zone).

Le driver sait aussi écrire la zone :

- les affectations `config.board_revision = …` et `config.board_name = …`, `set_boot_count(n)`, `increment_boot_count()`, `set_temperature_calibration(capteur, gain=…, offset=…)`, `set_accelerometer_calibration(ox=…, oy=…, oz=…)`, `set_magnetometer_calibration(hard_iron_x=…, …, soft_iron_z=…)` et `set_microphone_calibration(décalage)` changent un champ dans la copie gardée en mémoire. `clear_temperature_calibration(capteur)` retire la calibration de température d'un capteur, et `clear_microphone_calibration()` celle du microphone. Rien n'est encore écrit sur la carte.
- `save()` efface toute la zone, puis y réécrit **toute** la copie gardée en mémoire : les champs que `load()` a lus, y compris ceux que le driver ne connaît pas, et ceux qui viennent d'être changés. La zone est en mémoire flash, qui ne se réécrit pas sans être effacée : `save()` fait donc d'abord les vérifications qui ne touchent pas la zone, la taille du texte, qui doit rester sous 1024 octets, puis la présence de la zone sur le firmware DAPLink. En cas d'échec, elle lève une erreur `SteamiConfigSaveError`, une sorte d'`OSError` ; son texte, `str(erreur)`, dit pourquoi en une phrase en anglais :

  | `erreur.reason`  | Texte de l'erreur                                                       | État de la zone             |
  | ---------------- | ----------------------------------------------------------------------- | --------------------------- |
  | `NO_CONFIG_ZONE` | `no DAPLink config zone, nothing written`                               | pas touchée                 |
  | `TOO_LARGE`      | `the settings do not fit in the config zone, nothing written`           | pas touchée                 |
  | `ERASE_FAILED`   | `the erase of the config zone failed, the zone may be partly erased`    | peut-être effacée en partie |
  | `WRITE_FAILED`   | `the write failed after the erase, the config zone is empty or partial` | vide, ou un texte coupé     |

  L'attribut `erreur.zone_may_be_empty` vaut `True` pour les deux dernières : le code de révision, le nom et les calibrations enregistrés peuvent alors être perdus. La copie en mémoire les garde : un nouveau `save()`, avant la fin du programme, peut les réécrire.

- `SteamiConfig.unturned_magnetometer_axis(sx, sy, sz)` reçoit les trois échelles d'une calibration du magnétomètre, en valeurs brutes du capteur (LSB), et renvoie le premier axe, `"X"`, `"Y"` ou `"Z"`, dont la plage de mesure, soit deux fois l'échelle, reste sous `SteamiConfig.MIN_MAGNETOMETER_RANGE_LSB`, qui vaut 200 LSB. Une échelle qui n'est pas un nombre (NaN) est refusée de la même façon. Elle renvoie `None` quand les trois axes sont plausibles. D'après le commentaire du driver, 200 LSB font environ 30 µT ; une carte tournée dans toutes les directions couvre environ 2 × 300 LSB par axe avec le champ terrestre, une carte immobile seulement le bruit du capteur.
- `apply_temperature_calibration(driver)`, `apply_accelerometer_calibration(driver)`, `apply_magnetometer_calibration(driver)` et `apply_microphone_calibration(driver)` appliquent une calibration de la copie au driver d'un capteur, qui renvoie ensuite des mesures corrigées. Le capteur est reconnu au nom de la classe du driver, par exemple `BME280` ou `ISM330DL`. Sans calibration enregistrée, elles ne changent rien ; seule `apply_microphone_calibration()` renvoie alors `False`.

La couche `steami` lit elle-même la zone : `Steami.config()` renvoie la `SteamiConfig` de la carte, chargée au premier appel avec `load()`, ou `None` quand le firmware DAPLink n'a pas de zone de configuration ou que le pont ne répond pas. `Steami.begin()` y lit le code de révision pour reconnaître la release, et les classes de `steami` y prennent les calibrations de leurs capteurs à leur démarrage (voir [Une calibration appliquée sans rien faire](/docs/software/micropython/stockage#une-calibration-appliquée-sans-rien-faire)).

Comme `save()` réécrit toute la zone, un programme qui change un seul champ doit d'abord lire la zone, sinon il efface les autres. D'après les commentaires des exemples, une lecture ratée ressemble à une zone vide. Les quatre exemples de calibration ouvrent donc la zone avec une même fonction, `open_config()`, recopiée dans chacun, qui prend ses précautions :

1. elle vérifie la présence de la zone avec `has_config_zone()`, et sinon écrit `No config zone: update the DAPLink firmware of the board.` ; dans calibrate_microphone.py, c'est `Steami.config()` qui fait ce test, avant `open_config()`. Ce message s'affiche aussi quand le STM32F103 ne répond pas sur le bus, sauf dans calibrate_temperature.py, qui vérifie d'abord le pont et écrit alors `DAPLink bridge not detected.` ;
2. elle lit la zone avec `load_strict()`, et jusqu'à trois fois, 200 ms d'écart, tant que la zone paraît vide ; un texte qui n'est pas du JSON valide arrête l'exemple avec `The config zone does not hold valid JSON: nothing changed.` : la zone reste alors telle quelle, et les exemples de calibration ne la réécrivent pas tant qu'elle n'a pas été effacée avec [erase_config.py](#erase_config) ;
3. si la zone paraît toujours vide alors que `Steami.config()` y avait trouvé des champs au démarrage du programme, elle arrête l'exemple, sans rien écrire, avec `The config zone reads empty, but the board read it at startup: nothing changed, reset the board and try again.` ;
4. sinon, une zone vide est acceptée, avec le message `The config zone is empty: a new one is written.`

Une erreur de bus pendant la lecture lève `OSError` : l'exemple s'arrête alors sur cette erreur, avant d'avoir rien écrit.

Les quatre exemples de calibration enregistrent ensuite avec une autre fonction commune, `save_config()` :

1. elle appelle `save()` ; en cas d'échec, elle écrit, après une ligne vide, `Save failed:` suivi d'une espace, du texte de l'erreur et d'un point, par exemple `Save failed: the settings do not fit in the config zone, nothing written.` ;
2. si la zone n'a pas été touchée (`NO_CONFIG_ZONE` ou `TOO_LARGE`), elle ajoute `The config zone was not changed: nothing saved.` et l'exemple s'arrête ;
3. si la zone a pu être effacée (`ERASE_FAILED` ou `WRITE_FAILED`), elle attend 200 ms, écrit `Saving again...` et rappelle `save()`, avec la copie toujours en mémoire, trois essais en tout ; dès qu'un essai réussit, l'exemple continue normalement ;
4. après trois échecs, elle écrit `The config zone may now be empty: the settings it held (board name, revision, calibrations) are lost and must be saved again. Run this example again; if it reports that the zone does not hold valid JSON, erase the zone first with the erase_config example.` et l'exemple s'arrête.

D'après le code, relancer l'exemple après ce dernier message n'enregistre que sa propre calibration : le code de révision, le nom et les autres calibrations perdus sont à réécrire par un programme (voir [Modifier la configuration](/docs/software/micropython/stockage#modifier-la-configuration)), d'après ce que show_config.py affichait avant.

Ces deux fonctions suivent les étapes des fonctions `openConfig()` et `saveConfig()` des [exemples Arduino du même nom](/docs/software/arduino/exemples/steami-config#le-driver-en-bref), avec les mêmes messages, au mot « example » près (« sketch » en Arduino).

## show_config.py {#show_config}

**Ce qu'on observe** : le programme écrit une seule fois dans la console le contenu de la zone de configuration, par rubriques, puis s'arrête. Par exemple, avec la zone donnée plus haut :

```text
=== STeaMi Configuration ===

Board info
----------
Board revision:  131 (V1c, index 1)
Board name:      STeaMi-01

Temperature calibration
-----------------------
  bme280      gain=1.0000  offset=-0.50 C

Magnetometer calibration
------------------------
  (none)

Accelerometer calibration
-------------------------
  (none)

Boot counter
------------
  (not set)

Raw data
--------
{'rev': 131, 'name': 'STeaMi-01', 'tc': {'bme': {'g': 1, 'o': -0.5}}}
```

Un champ absent est suivi de `(not set)`, une rubrique de calibration vide de `(none)`. Seuls les capteurs qui ont une calibration de température ont une ligne. La dernière rubrique, `Raw data`, montre le contenu décodé de la zone, avec ses clés courtes ; l'ordre des clés peut y différer de celui du texte de la zone.

Une zone vide donne `(not set)` et `(none)` partout, et `{}` sous `Raw data`. **Une zone qui ne contient pas de JSON valide donne exactement la même sortie** : `load()` la prend pour une zone vide, sans message d'erreur. Une zone qui paraît vide sur une carte calibrée mérite donc une seconde lecture, et, avant toute écriture, un essai d'un exemple de calibration, qui signale le JSON invalide (voir [Le driver en bref](#le-driver-en-bref)).

Si le STM32F103 ne répond pas sur le bus I²C, le programme s'arrête sur une erreur `OSError`, avant d'avoir rien écrit.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/show_config.py

```

**Comment ça marche** : le programme crée le bus `I2C(1)`, le pont `DaplinkBridge` et la configuration `SteamiConfig`, puis lit la zone avec `config.load()`. Il interroge ensuite chaque champ, et écrit `(not set)` ou `(none)` quand la fonction renvoie `None`. Il n'appelle pas `has_config_zone()` avant de lire : sur une carte dont le firmware DAPLink est ancien, sans zone de configuration, il envoie quand même la commande de lecture, sur laquelle ces firmwares se bloquent (voir [Lire la configuration](/docs/software/micropython/stockage#lire-la-configuration)). Mettre d'abord le firmware à jour.

Le code de révision est un nombre à trois chiffres : les centaines donnent la génération, les dizaines la release (1 pour a, 2 pour b, 3 pour c) et les unités l'indice du schéma, 0 pour un prototype (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). La fonction `describe_revision()` de l'exemple fait ce décodage elle-même : `131` s'affiche `131 (V1c, index 1)` et `130` s'affiche `130 (V1c, prototype)`. Un nombre qui n'est pas de la génération 1 ou dont la release n'est pas a, b ou c est suivi de `(unknown code)`.

Les calibrations de température sont demandées pour les six capteurs que le driver connaît, quelle que soit la release de la carte, dans cet ordre : `wsen_hids`, `wsen_pads`, `bme280`, `lis2mdl`, `ism330dl` et la clé historique `hts221`. Le programme désigne chaque capteur par son nom, comme `"bme280"` : c'est ce nom qui s'affiche. Dans la zone, le même capteur est rangé sous une clé plus courte, `bme` ; le driver fait la correspondance. Le gain s'affiche avec quatre décimales, le décalage avec deux ; la température corrigée vaut `mesure × gain + décalage`.

Les décalages du magnétomètre (« hard iron ») sont en valeurs brutes du capteur et s'affichent avec quatre décimales et leur signe, comme les échelles (« soft iron »), sans signe. Les décalages de l'accéléromètre, en g, s'affichent aussi avec quatre décimales et leur signe. Pour ces deux calibrations, une valeur qui manque dans la zone prend sa valeur neutre : 0 pour un décalage, 1 pour une échelle.

show_config.py n'a pas de rubrique pour la calibration du microphone (`mi`) : elle n'apparaît que dans `Raw data`, par exemple `'mi': {'o': 2.5}`. La même ligne montre une clé qu'un autre outil aurait déposée dans la zone.

L'exemple [show_config](/docs/software/arduino/exemples/steami-config#show_config) de la bibliothèque Arduino affiche les mêmes champs, présentés autrement et sans la rubrique `Raw data`. Lui signale une zone qui ne contient pas de JSON valide.

## calibrate_temperature.py {#calibrate_temperature}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** les calibrations de température déjà enregistrées pour les capteurs qu'il mesure, y compris celle du capteur de référence, remise à gain 1 et décalage 0 : une calibration de ce capteur faite d'après un thermomètre est perdue. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)).

:::

**Avant de le lancer** : laisser la carte quelques minutes à une température ambiante stable, loin d'une source de chaleur (main, lampe, ordinateur), comme le demande l'en-tête de l'exemple.

**Ce qu'on observe** : le programme écrit une seule fois dans la console la release de la carte et la température de son capteur de référence, puis, pour chacun des autres capteurs de température, sa mesure et le décalage calculé. Il enregistre la calibration, relit la zone et affiche la température de chaque capteur, calibration appliquée : toutes doivent être proches de celle de la référence. Par exemple, sur une V1c (valeurs données pour l'exemple) :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
Board V1c, reference bme280: 23.41 C
  lis2mdl   : 25.12 C -> offset -1.71
  ism330dl  : 24.80 C -> offset -1.39

Calibration saved.

Verification (after reload):
  bme280    : 23.42 C
  lis2mdl   : 23.40 C
  ism330dl  : 23.45 C
```

La référence dépend de la release : le BME280 (`bme280`) sur une V1c, dont les autres capteurs sont le LIS2MDL et l'ISM330DL ; le WSEN-HIDS (`wsen_hids`) sur une V1a ou une V1b, dont les autres capteurs sont le WSEN-PADS, le LIS2MDL et l'ISM330DL. La release s'écrit `V1c`, `V1b` ou `V1a` quand elle vient du code de révision, `V1a/V1b` quand la carte a été reconnue à ses capteurs. Un capteur qui ne répond pas au démarrage est suivi de `does not answer, skipped` : son ancienne calibration reste dans la zone. Le programme s'arrête ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `Unknown board release: call Steami.begin("V1c") (or "V1b", "V1a").` : `Steami.begin()` n'a pas reconnu la carte ; la couche `steami` écrit avant ce message une ligne qui se termine par `(E01)`, puis `[STeaMi] Board unknown (nothing detected)` ;
- `The reference sensor bme280 does not answer.` (ou `wsen_hids`) : le capteur de référence n'a pas répondu, au démarrage ou à sa mesure ;
- `lis2mdl   : read failed, nothing saved.`, en retrait (ou le nom d'un autre capteur) : le capteur a répondu au démarrage, mais sa mesure a échoué ;
- les messages de `open_config()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Le programme s'arrête aussi, après avoir affiché les valeurs mesurées, quand l'enregistrement échoue : `save_config()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, lancer [show_config.py](#show_config) pour vérifier son état.

Si la zone a été écrite mais ne peut pas être relue, le programme écrit `The config zone could not be read back.` à la place de la vérification.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_temperature.py confirm="Remplace les calibrations de température enregistrées dans la zone de configuration de la carte, remet celle du capteur de référence à gain 1 et décalage 0, retire l'ancienne calibration du capteur HTS221 et réécrit les autres réglages de la zone"

```

**Comment ça marche** : le programme appelle `Steami.begin()`, qui reconnaît la release, puis crée le pont sur le bus de la carte, `Steami.i2c()`, et ouvre la zone avec `open_config()`. Il choisit la liste des capteurs selon la release ; le premier de la liste est la référence. Chaque capteur est lu par le driver partagé de la carte, comme `Steami.bme280()`, qui vaut `None` pour un capteur qui ne répond pas. Le programme retire d'abord toute calibration de chaque driver avec `set_temp_offset(0.0)`, qui remet aussi le gain à 1, puis attend 200 ms pour laisser au LIS2MDL et à l'ISM330DL le temps de préparer une mesure.

Il lit ensuite la référence, une seule fois, et lui donne la calibration neutre : gain 1, décalage 0. Il retire aussi la clé historique `hts` : sur une V1a ou une V1b, la carte l'appliquerait au WSEN-HIDS à la place de `hid`, quand celle-ci est neutre. Pour chacun des autres capteurs, il fait une seule mesure et calcule `décalage = référence − mesure`, avec un gain de 1 : corrigée, la mesure du capteur vaut celle de la référence. Après l'enregistrement, il relit la zone avec `load_strict()`, applique à chaque driver sa calibration avec `apply_temperature_calibration()`, et refait une mesure.

Chaque décalage repose sur une seule mesure de chaque capteur : un écart passager, par exemple une main posée près de la carte, se retrouve dans le décalage, et la calibration est alors à refaire. L'exemple ne corrige pas la référence elle-même : il aligne les capteurs de la carte sur elle. Pour corriger la référence d'après un thermomètre, enregistrer son gain et son décalage avec `config.set_temperature_calibration("bme280", gain=…, offset=…)` (ou `"wsen_hids"` sur une V1a ou une V1b), puis `config.save()`.

La classe `Temperature` de la couche `steami` applique les calibrations `bme`, `hid` et `pad` (voir [Les calibrations des capteurs](/docs/software/micropython/stockage#les-calibrations-des-capteurs)). Aucune classe n'applique celles de `mag` et `ism` : elles servent aux programmes qui lisent la température du LIS2MDL ou de l'ISM330DL avec leur driver et `apply_temperature_calibration()`. Sur une V1c, l'exemple ne change donc pas la température donnée par `Temperature`, sauf si le BME280 avait déjà une calibration : l'exemple la remplace par la calibration neutre.

L'exemple [calibrate_temperature](/docs/software/arduino/exemples/steami-config#calibrate_temperature) de la bibliothèque Arduino fait les mêmes étapes, avec les mêmes messages.

## calibrate_accelerometer.py {#calibrate_accelerometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration de l'accéléromètre déjà enregistrée (clé `ca`). Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). L'exemple refuse une carte nettement penchée, posée sur un bord ou écran vers le bas, mais une carte penchée de quelques degrés ou tenue en main, encore dans la tolérance, enregistre une calibration fausse.

:::

**Avant de le lancer** : poser la carte à plat, écran vers le haut, sur une table, et ne plus la toucher pendant une dizaine de secondes, jusqu'au message `Done!`.

**Ce qu'on observe** : le programme demande de poser la carte à plat, attend 2 secondes, puis mesure l'accélération pendant 2 secondes environ. Il écrit dans la console la moyenne mesurée, vérifie qu'elle est celle d'une carte à plat, écran vers le haut, puis écrit les décalages calculés, enregistre ces décalages, relit la zone et affiche les décalages relus. Il termine par cinq mesures corrigées, à une demi-seconde d'écart, qui doivent être proches de (0, 0, −1 g). Par exemple (valeurs données pour l'exemple) :

```text
=== Accelerometer Calibration ===

Place the board flat (screen up) and keep it still...

Measured average:
  ax = 0.012 g
  ay = -0.020 g
  az = -0.985 g

Computed offsets:
  ox = 0.012 g
  oy = -0.020 g
  oz = 0.015 g

Calibration saved to config zone.

Applied offsets after reload:
  ox = 0.012 g
  oy = -0.020 g
  oz = 0.015 g

Verification (5 corrected readings):
  1: ax=0.001 ay=-0.002 az=-1.001
  2: ax=0.000 ay=-0.001 az=-1.000
  3: ax=0.002 ay=-0.002 az=-0.999
  4: ax=0.001 ay=0.000 az=-1.001
  5: ax=0.001 ay=-0.001 az=-1.000

Done! Calibration is stored and will be restored at next boot.
```

Le programme s'arrête ensuite.

Il s'arrête sans rien écrire, juste après la moyenne mesurée, quand la carte n'est pas à plat, écran vers le haut. La moyenne est acceptée seulement si chaque axe reste à 0,15 g au plus de (0, 0, −1 g) : `ax` et `ay` entre −0,15 et +0,15 g, `az` entre −1,15 et −0,85 g. Sinon, le programme écrit, après une ligne vide et à la place des décalages :

```text
The board is not lying flat, screen up: nothing saved.
It lies screen down: turn it over.
Lay the board on a level table, screen up (az close to -1 g, ax and ay close to 0), keep it still, and run the example again.
```

La deuxième ligne n'apparaît que si `az` dépasse +0,5 g : la carte est alors écran vers le bas. Pour recommencer, poser la carte comme demandé et cliquer de nouveau sur **Essayer sur la carte**.

Le programme s'arrête aussi sans rien écrire sur les messages de `open_config()`, décrits dans [Le driver en bref](#le-driver-en-bref), et sur une erreur Python quand l'accéléromètre ne répond pas. Il s'arrête enfin, après avoir affiché les décalages calculés, quand l'enregistrement échoue : `save_config()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée. Après un échec qui a pu effacer la zone, lancer [show_config.py](#show_config) pour vérifier son état.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_accelerometer.py confirm="Remplace la calibration de l'accéléromètre enregistrée dans la zone de configuration de la carte et réécrit les autres réglages de la zone, si la carte est à peu près à plat, écran vers le haut"

```

**Comment ça marche** : le programme crée le bus `I2C(1)`, le pont et la configuration, puis ouvre la zone avec `open_config()`, en se servant de `Steami.config()` pour savoir si la carte y avait trouvé des champs. Il crée ensuite son propre driver de l'accéléromètre, `ISM330DL(i2c)`, qui n'a aucun décalage : il mesure l'accélération brute. Il fait 100 lectures en g avec `acceleration_g()`, à 20 ms d'écart, et en calcule la moyenne.

Posée à plat, écran vers le haut, la carte doit mesurer (0, 0, −1 g) : seule la pesanteur agit, le long de l'axe Z. Les décalages sont donc l'écart à ces valeurs : `ox` vaut la moyenne sur X, `oy` la moyenne sur Y, et `oz` la moyenne sur Z plus 1 g. Le driver retire ensuite ces décalages de chaque mesure. Le programme les enregistre avec `set_accelerometer_calibration()` puis `save_config()`. Il relit la zone dans une nouvelle `SteamiConfig`, avec `load()`, crée un second driver, lui applique la calibration relue avec `apply_accelerometer_calibration()`, et affiche les décalages que ce driver utilise (`get_accel_offset()`) avant les cinq mesures corrigées. Si la zone relue paraît vide, ces décalages valent 0.

Avant de calculer ces décalages, le programme vérifie avec `is_flat_screen_up()` que la moyenne est bien celle d'une carte à plat, écran vers le haut, à 0,15 g près sur chaque axe (`FLAT_TOLERANCE_G`). Une carte penchée, posée sur un bord ou retournée donnerait des « décalages » qui contiennent son inclinaison : écran vers le bas, par exemple, la moyenne sur Z vaut environ +1 g et `oz` vaudrait environ 2 g. D'après le code, la tolérance laisse passer une petite inclinaison : 0,15 g sur X ou sur Y correspond à environ 8,6° autour d'un seul axe, et cette inclinaison entre alors dans les décalages.

La vérification se fait dans la même position que la mesure : elle ne révèle pas une carte un peu penchée, puisque les mesures corrigées affichent quand même environ (0, 0, −1 g). Si `ox` ou `oy` dépasse nettement quelques centièmes de g, poser la carte sur une table plane et refaire la calibration.

La classe `Accelerometer` de la couche `steami` applique cette calibration à son démarrage (voir [Les calibrations des capteurs](/docs/software/micropython/stockage#les-calibrations-des-capteurs)).

L'exemple [calibrate_accelerometer](/docs/software/arduino/exemples/steami-config#calibrate_accelerometer) de la bibliothèque Arduino fait les mêmes contrôles. Il affiche chaque mesure corrigée sur trois lignes, et un message à lui quand l'accéléromètre ne répond pas.

## calibrate_magnetometer.py {#calibrate_magnetometer}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du magnétomètre déjà enregistrée (clé `cm` : décalages et échelles), celle dont se servent la boussole et le magnétomètre. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). Rien n'est écrit avant un appui sur le bouton **MENU**.

:::

**Avant de le lancer** : s'éloigner des objets métalliques et des aimants, qui faussent le champ mesuré, et garder la carte en main, câble USB branché.

**Ce qu'on observe** : l'écran affiche « COMPAS », la consigne « Tournez la carte dans toutes les directions » et « MENU pour demarrer », et la console écrit que le programme attend le bouton **MENU**. Le programme attend sans limite de temps : le bouton **Arrêter** de la page l'interrompt sans rien écrire. Après l'appui, il mesure le champ magnétique pendant 12 secondes environ, et l'écran compte les secondes qui restent : pendant ce temps, tourner lentement la carte dans toutes les directions, pour que chaque axe pointe tour à tour vers le haut, vers le bas et sur les côtés. Le programme vérifie que la carte a assez tourné, enregistre la calibration, relit la zone et affiche cinq caps, à une demi-seconde d'écart, sur l'écran et dans la console. Cette vérification démarre une demi-seconde après l'enregistrement : poser la carte à plat dès la fin des 12 secondes de mesure, sinon les premiers caps sont pris carte en mouvement. Les cinq caps doivent être proches les uns des autres si la carte ne bouge pas. Par exemple (valeurs données pour l'exemple) :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
=== Magnetometer Calibration ===

Press MENU to start, then turn the board in every direction.
Acquisition for 12 s: keep turning the board...
Calibration complete!
Verification (5 readings, board flat):
  Reading 1: 87.3 deg
  Reading 2: 87.5 deg
  Reading 3: 87.1 deg
  Reading 4: 87.4 deg
  Reading 5: 87.2 deg

Done! Calibration stored.
```

L'écran affiche à la fin les cinq caps, en degrés entiers, et « Termine ! ». Le programme s'arrête ensuite. Contrairement à l'exemple Arduino, il n'écrit pas dans la console les décalages et les échelles calculés : [show_config.py](#show_config) les affiche.

Le programme s'arrête sans rien écrire dans la zone dans ces cas :

- les messages de `open_config()`, décrits dans [Le driver en bref](#le-driver-en-bref) ;
- une erreur Python quand le magnétomètre ne répond pas au démarrage ;
- une lecture du LIS2MDL échoue pendant les 12 secondes : aucune calibration n'est calculée, l'écran affiche « Echec de la mesure, Rien sauve », et le programme écrit, après une ligne vide, `Acquisition failed: a reading of the LIS2MDL failed during the 12 s, so no calibration was computed. The config zone was not changed: nothing saved. Run the example again.` ;
- la carte n'a pas assez tourné : sur un axe au moins, la mesure a varié de moins de 200 LSB (voir `unturned_magnetometer_axis()` dans [Le driver en bref](#le-driver-en-bref)). L'écran affiche « Axe X pas assez tourne, Rien sauve », et le programme écrit, après une ligne vide et à la place de `Calibration complete!`, `The board was not turned enough on axis X: nothing saved, turn it in every direction. Run the example again.`, avec la lettre du premier axe en cause (`X`, `Y` ou `Z`).

Pour recommencer, cliquer de nouveau sur **Essayer sur la carte**, appuyer sur **MENU**, et tourner la carte dans toutes les directions pendant toute l'acquisition.

Le programme s'arrête enfin, après `Calibration complete!`, quand l'enregistrement échoue : l'écran affiche « Echec de la sauvegarde », et `save_config()` écrit la raison dans la console, et si la zone est intacte ou si elle a pu être effacée. Après un échec qui a pu effacer la zone, lancer [show_config.py](#show_config) pour vérifier son état.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_magnetometer.py confirm="Après un appui sur MENU, remplace la calibration du magnétomètre (celle de la boussole) enregistrée dans la zone de configuration de la carte et réécrit les autres réglages de la zone"

```

**Comment ça marche** : le programme démarre d'abord l'écran de la carte avec `Screen().begin()`, qui réserve tôt la mémoire de l'image (voir [Écran](/docs/software/micropython/ecran)) : le SSD1327 sur une V1a ou une V1b, le GC9A01 rond sur une V1c. Il ouvre la zone avec `open_config()`, crée son propre driver du magnétomètre, `LIS2MDL(i2c)`, et lit le bouton **MENU** directement par sa broche, `Pin("MENU_BUTTON")` : la fonction `wait_menu()` attend que le bouton soit enfoncé, puis relâché. Il fait ensuite 600 lectures du champ avec `magnetic_field()`, en valeurs brutes, à 20 ms d'écart, et garde le minimum et le maximum sur chaque axe. Toutes les 50 lectures, il redessine le compte à rebours. L'acquisition fait tout ou rien : à la première lecture ratée, elle s'arrête, et l'exemple n'enregistre rien.

Sans perturbation, le champ terrestre mesuré sur un axe va de −B à +B quand la carte tourne : le milieu de cet intervalle vaut 0 et sa demi-largeur B. Les pièces métalliques et les aimants de la carte ajoutent un champ fixe, qui décale le milieu : c'est le **décalage** (« hard iron »), `(min + max) / 2`. L'**échelle** (« soft iron »), `(max − min) / 2`, est la demi-largeur, qui peut différer d'un axe à l'autre ; elle vaut 1 pour un axe dont la mesure n'a pas varié. Un axe qui n'a pas pointé dans les deux sens pendant l'acquisition donne un milieu faux : d'où la consigne de tourner la carte dans toutes les directions.

Une carte laissée immobile donne une calibration sans erreur de lecture mais inutile : des décalages égaux au champ mesuré et des échelles de la taille du bruit, soit un cap au hasard. Le programme passe donc les trois échelles à `SteamiConfig.unturned_magnetometer_axis()`, qui refuse un axe dont la plage, deux fois l'échelle, reste sous 200 LSB : un axe immobile, d'échelle 1, est toujours refusé. Ce contrôle ne détecte qu'un axe trop peu tourné : une carte tournée assez sur chaque axe, mais pas dans les deux sens, passe le contrôle avec un milieu faux.

Le programme enregistre ces six valeurs avec `set_magnetometer_calibration()` puis `save_config()`, relit la zone dans une nouvelle `SteamiConfig`, crée un second driver, lui applique la calibration relue avec `apply_magnetometer_calibration()`, et affiche cinq caps avec `heading_flat_only()`. Ce cap, de 0 à 360°, compté dans le sens des aiguilles d'une montre depuis le nord, ne vaut que pour une carte à plat : il n'utilise que les axes X et Y, sans compenser l'inclinaison.

Les classes `Magnetometer` et `Compass` de la couche `steami` appliquent cette calibration à leur démarrage : la première ne retire que les décalages, la seconde utilise aussi les échelles pour le cap (voir [Les calibrations des capteurs](/docs/software/micropython/stockage#les-calibrations-des-capteurs)).

L'exemple [calibrate_magnetometer](/docs/software/arduino/exemples/steami-config#calibrate_magnetometer) de la bibliothèque Arduino fait les mêmes contrôles, sans se servir de l'écran.

## calibrate_microphone.py {#calibrate_microphone}

:::warning Cet exemple écrit dans la zone de configuration

Il **remplace** la calibration du microphone déjà enregistrée (clé `mi`), le décalage que la classe `Microphone` ajoute au niveau estimé. Les autres champs de la zone sont réécrits tels qu'ils ont été lus (voir les réserves de [Le driver en bref](#le-driver-en-bref)). L'exemple enregistre la mesure quel que soit le son de la pièce, et ne vérifie pas que le décalage calculé est vraisemblable : sans le son de référence, ou avec une référence fausse, il enregistre une calibration fausse.

:::

**Avant de le lancer** : il faut un **sonomètre de référence** et un son stable, joué par un haut-parleur, pas une voix. L'en-tête de l'exemple déconseille un son pur et recommande un bruit limité à une bande autour de 1 kHz (voir plus bas). Tenir le sonomètre à côté de la carte, lire le niveau du son en dB SPL, l'écrire dans la constante `REFERENCE_DB_SPL` en tête du programme, puis le lancer sans changer le son. Dans l'exemple, cette constante vaut 70 dB SPL : le bouton **Essayer sur la carte** de cette page lance le programme tel qu'il est affiché, qui ne convient qu'à un son mesuré à 70 dB SPL. Pour une autre valeur, copier le programme dans [Thonny](/docs/software/micropython/outils/thonny) ou un éditeur, changer la ligne `REFERENCE_DB_SPL = 70.0`, puis le lancer de là.

La carte ne pondère pas le son, alors qu'un sonomètre réglé en dB(A) atténue les sons graves. Autour de 1 kHz, la pondération A change peu le niveau : prendre un bruit limité à une bande autour de 1 kHz, et pas un son pur, dont les réflexions de la pièce faussent la comparaison. L'en-tête de l'exemple donne une commande `ffmpeg` qui fabrique ce bruit. Les conseils pour étalonner et le résultat d'un étalonnage sur une V1c sont dans [Ce que vaut l'estimation](/docs/software/micropython/capteurs/microphone#ce-que-vaut-lestimation).

**Ce qu'on observe** : le programme écrit dans la console la référence, puis mesure le niveau sonore pendant 5 secondes. Il écrit la moyenne mesurée et le décalage calculé, enregistre ce décalage, relit la zone, l'applique et mesure de nouveau pendant 5 secondes : la moyenne affichée après la calibration doit être proche de la référence. Par exemple (valeurs données pour l'exemple) :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
Reference: 70.0 dB SPL. Measuring for 5 s, keep the sound steady...
  before: 67.3 dB SPL -> offset +2.7 dB

Calibration saved.

Verification (after reload), measuring for 5 s...
  after: 70.0 dB SPL
```

Le décalage est écrit avec son signe, `+` ou `-`, et un chiffre après le point. Si aucune fenêtre n'a donné de niveau pendant la vérification, la dernière ligne devient `after: no level measured`. Le programme s'arrête ensuite.

Le programme s'arrête sans rien écrire dans la zone dans ces cas, et le message remplace la suite de la sortie :

- `No config zone: update the DAPLink firmware of the board.` : `Steami.config()` n'a pas trouvé de zone de configuration, parce que le firmware DAPLink n'en a pas ou que le STM32F103 ne répond pas ;
- `No microphone: no answer` : le microphone n'envoie aucun son ; la couche `steami` écrit avant ce message une ligne qui se termine par `(E10)`. Le message se termine par `no memory` quand la mémoire manque pour le microphone ;
- `The microphone stopped.` : juste après le démarrage, `Steami.imp34dt05()` n'a pas rendu le driver partagé, parce que le microphone ne tourne plus et ne redémarre pas ;
- `No level measured: nothing saved.`, après la ligne `Reference:` : aucune fenêtre n'a donné de niveau pendant les 5 secondes de mesure ;
- les autres messages de `open_config()`, décrits dans [Le driver en bref](#le-driver-en-bref).

Dans ces cas, l'ancienne calibration du microphone reste dans la zone. Contrairement à calibrate_temperature.py, cet exemple ne s'arrête pas quand `Steami.begin()` ne reconnaît pas la release : le microphone est le même sur toutes les releases.

Le programme s'arrête aussi, après avoir affiché le décalage calculé, quand l'enregistrement échoue : `save_config()` affiche alors la raison, et dit si la zone est intacte ou si elle a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)). Après un échec qui a pu effacer la zone, lancer [show_config.py](#show_config) pour vérifier son état. Si la zone relue n'a pas de calibration du microphone, le programme écrit `The config zone read back holds no microphone calibration.` à la place de la vérification.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/calibrate_microphone.py confirm="Remplace la calibration du microphone enregistrée dans la zone de configuration de la carte par un décalage calculé pour un son de référence de 70 dB SPL, et réécrit les autres réglages de la zone"

```

**Comment ça marche** : le programme appelle `Steami.begin()`, puis prend la configuration de la carte avec `Steami.config()` et la relit avec `open_config()`. Il règle la fenêtre du microphone à 200 ms avec `set_window()` et le démarre avec `begin()`. Ce démarrage applique la calibration `mi` enregistrée par un essai précédent : le programme prend donc le driver partagé avec `Steami.imp34dt05()`, lui retire tout décalage avec `set_level_offset(0.0)`, et retire la calibration de la copie en mémoire avec `clear_microphone_calibration()`. Rien n'est encore écrit sur la carte.

La fonction `average_level()` lit `read()` toutes les 200 ms pendant 5 secondes, soit 25 fenêtres, et renvoie la moyenne de ces niveaux en dB SPL, ou `nan` si aucune n'a donné de niveau. Le décalage vaut `référence − moyenne` : ajouté au niveau estimé, il donne celui du sonomètre. Le programme l'enregistre avec `set_microphone_calibration()` puis `save_config()`, relit la zone avec `load()`, applique au driver la calibration relue avec `apply_microphone_calibration()`, et refait la moyenne.

La vérification se fait avec le même son : elle montre que le décalage a été enregistré et appliqué, pas que la référence était juste. Un son qui change pendant la mesure, une voix ou un bruit de la pièce entrent dans la moyenne, et donc dans le décalage : refaire alors la calibration.

La classe `Microphone` de la couche `steami` applique cette calibration au démarrage du microphone, pour tous ses objets ; `set_offset()` s'y ajoute, en mémoire seulement (voir [Le décalage et la calibration](/docs/software/micropython/capteurs/microphone#le-décalage-et-la-calibration)). La bibliothèque Arduino lit la même clé, sous la même forme, depuis sa version 0.49.0 : sur la même carte, une calibration enregistrée ici est aussi appliquée à ses croquis, et inversement.

L'exemple [calibrate_microphone](/docs/software/arduino/exemples/steami-config#calibrate_microphone) de la bibliothèque Arduino fait les mêmes étapes, avec les mêmes messages.

## boot_counter.py {#boot_counter}

:::warning Cet exemple réécrit toute la zone de configuration

À chaque lancement, il ajoute 1 au compteur de démarrages (clé `bc`) et **réécrit toute la zone**. Contrairement aux exemples de calibration, il ne prend aucune précaution à la lecture : si la zone ne contient pas de JSON valide, ou si sa lecture paraît vide, il la remplace par le seul compteur, et le code de révision, le nom et les calibrations sont perdus. Avant de le lancer sur une carte calibrée, lancer [show_config.py](#show_config) et noter ce qu'il affiche.

:::

**Ce qu'on observe** : le programme écrit une seule ligne dans la console, puis s'arrête :

```text
Boot count: 1
```

Le nombre augmente de 1 à chaque lancement. Sur une zone sans compteur, il vaut 1. Le compteur ne compte que les lancements de ce programme : parmi les exemples, seul [populate_demo_config.py](#populate_demo_config) écrit aussi `bc`, en le mettant à 42.

Le programme s'arrête sur une erreur Python, sans message à lui, quand le STM32F103 ne répond pas sur le bus (`OSError`) ou quand l'enregistrement échoue (`SteamiConfigSaveError`, dont le texte dit si la zone a pu être effacée, voir [Le driver en bref](#le-driver-en-bref)).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/boot_counter.py confirm="Ajoute 1 au compteur de démarrages et réécrit toute la zone de configuration de la carte ; si la zone ne contient pas de JSON valide ou paraît vide, elle ne garde ensuite que ce compteur : code de révision, nom et calibrations perdus"

```

**Comment ça marche** : le programme crée le bus `I2C(1)`, le pont et la configuration, puis lit la zone avec `load()`. `increment_boot_count()` lit le compteur, compte 0 s'il manque, et y ajoute 1 dans la copie en mémoire ; `save()` réécrit toute la zone avec cette copie ; `get_boot_count()` relit la copie en mémoire, pas la zone. Le programme n'appelle pas `has_config_zone()` avant de lire : sur un firmware DAPLink sans zone de configuration, il envoie quand même la commande de lecture, sur laquelle ces firmwares se bloquent (voir [show_config.py](#show_config)).

Le nom de l'exemple vient de l'usage prévu par son en-tête : enregistré comme `main.py`, il compterait les démarrages de la carte. Il réécrirait alors la zone à chaque démarrage, et la mémoire flash du STM32F103 ne supporte qu'un nombre limité d'effacements (voir [Programmes à éviter sur une carte calibrée](/docs/software/micropython/stockage#programmes-à-éviter-sur-une-carte-calibrée)).

## populate_demo_config.py {#populate_demo_config}

:::danger Cet exemple remplace toute la zone de configuration

Après un appui sur le bouton **A**, il **remplace toute la zone** par des valeurs fictives, réservées aux essais : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer [show_config.py](#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

Les valeurs écrites ne sont pas neutres : la carte les applique ensuite comme de vraies calibrations, et ses mesures de température, d'accélération et de champ magnétique sont faussées. Le code de révision écrit, `131`, est celui d'une V1c : une V1a ou une V1b est ensuite prise pour une V1c, et `Temperature()` y cherche le BME280 de la V1c et ne mesure plus rien, jusqu'à ce que la zone soit effacée avec [erase_config.py](#erase_config) ou qu'un bon code de révision y soit écrit (voir [Modifier la configuration](/docs/software/micropython/stockage#modifier-la-configuration)).

**Ce qu'on observe** : après la ligne de la couche `steami`, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Populate the config zone with demo values ===

This replaces the whole DAPLink config zone with fictitious values: the board name and revision, the calibrations and the boot counter are lost.
The board then applies the demo calibrations to its sensors and reads revision 131 (V1c) from the zone.
Press A within 10 s to write them; B (or no press) cancels.
```

La suite dépend du bouton :

- **A** : le programme remplace la zone, puis écrit `Demo config written. Run show_config.py to verify.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing written.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing written.`, et la zone n'est pas touchée.

Le programme s'arrête ensuite. Si l'enregistrement échoue, il s'arrête sur une erreur Python `SteamiConfigSaveError`, dont le texte dit si la zone a pu être effacée (voir [Le driver en bref](#le-driver-en-bref)).

```python file=.external/micropython-steami-lib/lib/steami_config/examples/populate_demo_config.py confirm="Après un appui sur le bouton A, remplace toute la zone de configuration de la carte par des valeurs fictives : code de révision 131 (V1c), nom STeaMi Demo Board, calibrations de démonstration et compteur de démarrages à 42. Les valeurs précédentes, calibration du microphone comprise, sont perdues"

```

**Comment ça marche** : le programme démarre les boutons avec `Buttons().begin()` ; **A**, **B** et **MENU** fonctionnent même si le D-PAD ne répond pas. Il attend ensuite un appui avec `wait_for_press(10000)`, qui renvoie le nom du bouton appuyé, ou `None` au bout de 10 secondes. Seul un nouvel appui compte : un appui fait avant cette attente est oublié, et un bouton déjà enfoncé doit d'abord être relâché. Tout autre bouton que **A** annule.

Après **A**, le programme remplit une `SteamiConfig` neuve, sans appeler `load()` : sa copie en mémoire ne contient que les valeurs de démonstration, et `save()` remplace donc toute la zone. Il écrit le code de révision `131`, le nom `STeaMi Demo Board`, une calibration de température pour cinq capteurs (BME280, LIS2MDL, ISM330DL, WSEN-HIDS et WSEN-PADS), une calibration du magnétomètre, une calibration de l'accéléromètre et un compteur de démarrages à 42. Il n'écrit ni calibration du microphone ni clé historique `hts`.

D'après son en-tête, l'exemple Arduino du même nom écrit les mêmes valeurs, avec la même confirmation et les mêmes messages, et prend en plus des précautions avant et après l'enregistrement.

## erase_config.py {#erase_config}

:::danger Cet exemple efface toute la zone de configuration

Après un appui sur le bouton **A**, il efface **toute** la zone, et l'effacement est **définitif** : le code de révision, le nom de la carte, **toutes les calibrations enregistrées** (température, accéléromètre, magnétomètre, microphone) et le compteur de démarrages sont perdus, et rien ne permet de les retrouver ensuite. Avant de le lancer, lancer [show_config.py](#show_config) et noter ce qu'il affiche, pour pouvoir réécrire ces valeurs.

:::

**Quand s'en servir** : quand un exemple de calibration refuse la zone avec `The config zone does not hold valid JSON: nothing changed.`, par exemple après un enregistrement interrompu (voir [Le driver en bref](#le-driver-en-bref)). Les exemples de calibration ne réécrivent pas une telle zone ; une fois la zone effacée, le prochain exemple de calibration en écrit une nouvelle.

**Ce qu'on observe** : après la ligne de la couche `steami`, le programme écrit dans la console ce qu'il va faire, puis attend un appui pendant 10 secondes :

```text
=== Erase the config zone ===

This erases the whole DAPLink config zone: the board name and revision, the calibrations and the boot counter are lost.
Press A within 10 s to erase it; B (or no press) cancels.
```

La suite dépend du bouton :

- **A** : le programme écrit `Erasing the config zone...`, efface la zone, puis écrit `Config zone erased: it is empty now. Run a calibrate_* example to write a new one.` ;
- **B**, **MENU** ou un bouton du D-PAD : `Cancelled: nothing erased.`, et la zone n'est pas touchée ;
- aucun appui pendant 10 secondes : `No press for 10 s: nothing erased.`, et la zone n'est pas touchée.

Le programme s'arrête ensuite.

Sans zone de configuration, il s'arrête sans rien effacer, juste après la ligne de titre, avec `No config zone: update the DAPLink firmware of the board.` : le firmware DAPLink n'a pas de zone de configuration, ou le STM32F103 ne répond pas sur le bus ; le [mettre à jour](/docs/software/daplink#mise-à-jour-du-firmware) dans le premier cas.

Si l'effacement échoue sur le bus I²C, le programme écrit `The erase failed (…): the zone may be partly erased.`, avec le message de l'erreur entre les parenthèses, puis `Run this example again.` : relancer l'exemple et confirmer de nouveau avec **A**.

```python file=.external/micropython-steami-lib/lib/steami_config/examples/erase_config.py confirm="Après un appui sur le bouton A, efface toute la zone de configuration de la carte : code de révision, nom, toutes les calibrations et compteur de démarrages. L'effacement est définitif"

```

**Comment ça marche** : le programme n'utilise pas `SteamiConfig` : il n'a rien à lire ni à réécrire, et passe directement par le driver du pont, `DaplinkBridge`. Il démarre les boutons avec `Buttons().begin()`, puis vérifie la présence de la zone avec `has_config_zone()`. Il attend ensuite un appui avec `wait_for_press(10000)`, comme [populate_demo_config.py](#populate_demo_config). Après **A**, `clear_config()` efface la zone ; le programme n'y écrit rien d'autre.

Une fois la zone vide, la carte ne trouve plus de code de révision ni de calibration au démarrage : les classes de `steami` mesurent sans calibration, et `Steami.begin()` reconnaît la release d'après ses capteurs, ce qui ne distingue pas une V1a d'une V1b. Pour réécrire le code de révision et le nom, voir [Modifier la configuration](/docs/software/micropython/stockage#modifier-la-configuration).

L'exemple [erase_config](/docs/software/arduino/exemples/steami-config#erase_config) de la bibliothèque Arduino fait les mêmes contrôles, avec les mêmes messages ; il distingue en plus un STM32F103 qui ne répond pas d'un firmware sans zone de configuration, et s'arrête quand la release de la carte n'est pas reconnue.
