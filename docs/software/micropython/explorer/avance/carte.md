---
title: Reconnaître la carte
sidebar_position: 0.5
---

<!-- cspell:ignore colour dbfs readinto -->

# Reconnaître la carte

Les releases V1a, V1b et V1c de la STeaMi n'ont pas les mêmes capteurs d'environnement ni le même écran (voir [Révisions de la carte](/docs/hardware/revisions)). Le paquet `steami`, inclus dans le firmware MicroPython de la carte, fournit l'objet `Steami`, qui :

- reconnaît la release de la carte sur laquelle tourne le programme ;
- crée une seule fois, à la première demande, le driver des capteurs de la carte, de la jauge de batterie et de l'extenseur du D-PAD (voir [les drivers partagés](#aller-plus-loin--les-drivers-partagés)), sur le bus I²C interne, et le partage avec tout le programme ;
- signale les problèmes par de courts messages codés, comme `E01`.

Des classes par fonction s'appuient sur cet objet : `Temperature`, par exemple, lit la température avec le capteur de la carte, quelle que soit sa release. Il y en a pour les capteurs, le mouvement, la boussole, la lumière, le microphone, les boutons et l'écran (`Screen`). Un même programme peut ainsi tourner sur toutes les cartes. Les pages [Explorer la carte](../index.md) et [Écran](../ecran/index.md) donnent le programme de chaque classe ; cette page-ci décrit ce qu'elles ont en commun, la reconnaissance de la carte, les calibrations et les messages.

Les noms s'importent un par un, par exemple `from steami import Function, Steami` : `from steami import *` n'importe rien.

## Afficher la carte détectée

Ce programme de la bibliothèque affiche la release reconnue, d'où vient la réponse, puis l'état de chaque composant :

```python file=.external/micropython-steami-lib/lib/steami/examples/board_info.py

```

Cet exemple est présenté en détail dans [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/carte/reconnaitre-la-carte.md). Sur une V1c, batterie branchée, dont la zone de configuration porte le code de révision 131, la console affiche :

```text
[STeaMi] Board V1c (read from the board config, revision 131)
BME280 0x76 OK
ISM330DL 0x6B OK
LIS2MDL 0x1E OK
VL53L1X 0x29 OK
BQ27441 0x55 OK
MCP23009E 0x20 OK
GC9A01 screen not started
```

La première ligne donne la release et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](#comment-la-carte-est-reconnue)). `Steami.begin()` l'écrit une fois, à la reconnaissance de la carte, et `Steami.print_info()` ne la répète pas, sauf si elle n'a pas pu s'afficher à ce moment (bibliothèque rendue silencieuse par `Steami.set_logger(None)`). Sans code de révision, elle finit par `(detected: BME280 at 0x76, no revision in the board config)` si la zone de configuration existe, et par `(detected: BME280 at 0x76)` si le firmware DAPLink n'en a pas. Les lignes suivantes, écrites par `Steami.print_info()`, listent les composants I²C de cette release avec leur adresse et leur état :

| État             | Signification                                                                                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OK`             | le composant a répondu et son driver est prêt                                                                                                                                                                                          |
| `not responding` | le composant ne répond pas : absent, mal soudé ou non alimenté                                                                                                                                                                         |
| `not tried`      | aucune classe par fonction, ni `Steami.claim()`, ni l'accesseur de ce composant ne l'a encore demandé (voir [Un programme pour toutes les cartes](#un-programme-pour-toutes-les-cartes)) ; la reconnaissance de la carte ne compte pas |

La dernière ligne donne l'écran de la release, `GC9A01` sur une V1c, `SSD1327` sur une V1a ou une V1b, suivi de son état : `not started` tant que le programme n'a pas démarré l'écran, `OK`, ou `no memory` si la mémoire manque pour l'image de l'écran. Quand la release est inconnue (message `E01`), cette ligne n'apparaît pas.

Un composant dont la calibration a été appliquée affiche en plus `, calibrated` (voir [Calibrations](#calibrations)).

L'exemple `board_info.py` demande d'abord chaque composant possible avec `Steami.claim()` : ses lignes affichent donc `OK` ou `not responding`. La jauge de batterie ne répond que si une batterie est branchée : sans batterie, sa ligne devient `BQ27441 0x55 not responding`, sans que la carte soit en panne.

## Comment la carte est reconnue

`Steami.begin()` cherche la release une seule fois, dans cet ordre :

1. **Une release forcée** par le programme (voir [Forcer la release](#forcer-la-release)).
2. **Le code de révision** écrit dans la zone de configuration du DAPLink, par exemple `131` pour une V1c de série (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). Il n'est lu que si le firmware DAPLink de la carte possède une zone de configuration.
3. **Les capteurs présents** sur le bus I²C interne : le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 désignent une V1a ou une V1b.

Les capteurs ne permettent pas de distinguer une V1a d'une V1b : la release s'affiche alors `V1a/V1b`. Pour ce que fait la bibliothèque, ces deux releases sont identiques.

Un programme n'a pas besoin d'appeler `Steami.begin()` : la première classe démarrée, ou le premier appel à une méthode de `Steami` qui en a besoin, comme `Steami.release_name()` ou `Steami.has()`, reconnaît la carte. La fin de la première ligne indique la source de la réponse, que `Steami.origin()` donne aussi :

| Fin de la première ligne                     | `Steami.origin()` | Source                                       |
| -------------------------------------------- | ----------------- | -------------------------------------------- |
| `(forced by Steami.begin())`                 | `"forced"`        | release forcée par le programme              |
| `(read from the board config, revision 131)` | `"config"`        | code de révision de la zone de configuration |
| `(detected: BME280 at 0x76)`                 | `"probe"`         | capteur trouvé sur le bus I²C interne        |
| `(nothing detected)`                         | `"none"`          | release inconnue (message `E01`)             |

Quand la zone de configuration se lit mais ne contient pas de code de révision, `(detected: …)` et `(nothing detected)` se terminent par `, no revision in the board config`, par exemple `(detected: BME280 at 0x76, no revision in the board config)`. Sans cette mention, la bibliothèque n'a lu aucune zone de configuration : le firmware DAPLink n'en a pas (le [mettre à jour](../../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)), le pont DAPLink ne répond pas, ou la zone est illisible. Une fois le code [écrit dans la zone](#corriger-le-code-de-révision), la carte est reconnue sans interroger ses capteurs.

Un code de révision d'indice 0 ajoute `, prototype` : `(read from the board config, revision 130, prototype)`. `Steami.revision()` donne le code lu dans la zone de configuration, ou `None` s'il n'y en a pas, et `Steami.is_prototype()` vaut `True` pour un prototype.

## Un programme pour toutes les cartes

Dix-sept classes lisent ou pilotent une fonction de la carte sans qu'il faille choisir le capteur : `Temperature`, `Humidity`, `Pressure`, `Distance`, `Proximity`, `Battery`, `Accelerometer`, `Gyroscope`, `Magnetometer`, `Compass`, `Light`, `Color`, `Gesture`, `Buttons`, `Pad`, `UsbFile` et `Microphone`. Chacune prend le composant qui sert cette fonction sur la release de la carte et partage le driver que `Steami` a déjà créé. `Screen` fait de même pour l'écran : elle dessine sur le SSD1327 d'une V1a ou d'une V1b, ou sur le GC9A01 d'une V1c, et y place titres, valeurs et widgets (voir [Écran](../ecran/index.md)). Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur une V1a, une V1b ou une V1c :

```python file=.external/micropython-steami-sample/examples/carte/toutes-les-cartes/main.py

```

**Dossier** : <LienSample id="carte/toutes-les-cartes" />.

Le programme n'appelle pas `Steami.begin()` : la première classe démarrée reconnaît la carte.

Ce programme écrit la release de la carte dans la console et sur l'écran, puis dit si la carte mesure la distance :

```python file=.external/micropython-steami-sample/examples/carte/version/main.py

```

**Dossier** : <LienSample id="carte/version" />.

`Steami.release_name()` donne la release en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), et `Steami.has(Function.DISTANCE)` dit si elle possède la fonction. Sur une V1c, la console écrit la ligne `[STeaMi] Board V1c (…)`, au démarrage de l'écran, puis `V1c`, et l'écran montre `V1c` en titre et « distance : oui » en bas. Le même programme existe [en blocs](../../../blocs/explorer/avance/carte.md#un-programme-pour-toutes-les-cartes).

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](../index.md), et la page [LED, boutons et pads](../led-boutons/index.md) pour les boutons, les pads et la LED RGB, commence par le programme de sa classe ; la page [Écran](../ecran/index.md) fait de même pour l'écran, et la page [Stockage](../fichiers/disque-usb.md) pour le fichier du disque USB. La LED RGB a aussi sa classe, `Led`, sans `begin()` : la LED est sur trois broches du microcontrôleur, et il n'y a pas de composant à chercher. La classe `Radio`, qui échange des messages et des annonces entre cartes par Bluetooth, a la même forme commune (voir [Radio et Bluetooth](../radio/index.md)).

Les exemples de la bibliothèque pour chaque classe sont présentés dans [Exemples STEAMI](../../reference/exemples/steami-board/index.md).

### La forme commune

Les dix-sept classes ont les mêmes méthodes :

| Méthode          | Rôle                                                                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `begin()`        | cherche le composant de la fonction et le démarre ; renvoie `False`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien                                                                                                                       |
| `is_available()` | `True` si `begin()` a réussi                                                                                                                                                                                                                                       |
| `status()`       | l'état de la fonction : `Status.NOT_STARTED` avant `begin()`, puis `Status.OK`, `Status.NOT_RESPONDING`, ou `Status.NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c) ; `Status.NO_MEMORY` aussi pour le microphone |
| `error()`        | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"`, `"not on this board"` ou `"no memory"` ; `""` (texte vide) quand tout va bien                                                                                                      |
| `chip()`         | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                  |

Créer l'objet d'une classe ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

### Quel composant pour quelle fonction

| Classe          | Mesure                  | V1a / V1b                                                   | V1c                   |
| --------------- | ----------------------- | ----------------------------------------------------------- | --------------------- |
| `Temperature`   | température             | WSEN-HIDS, sinon WSEN-PADS                                  | BME280                |
| `Humidity`      | humidité                | WSEN-HIDS                                                   | BME280                |
| `Pressure`      | pression, altitude      | WSEN-PADS                                                   | BME280                |
| `Distance`      | distance                | VL53L1X                                                     | VL53L1X               |
| `Proximity`     | proximité               | VL53L1X                                                     | VL53L1X               |
| `Battery`       | batterie                | BQ27441                                                     | BQ27441               |
| `Accelerometer` | accélération            | ISM330DL                                                    | ISM330DL              |
| `Gyroscope`     | vitesse de rotation     | ISM330DL                                                    | ISM330DL              |
| `Magnetometer`  | champ magnétique        | LIS2MDL                                                     | LIS2MDL               |
| `Compass`       | cap                     | LIS2MDL                                                     | LIS2MDL               |
| `Light`         | lumière ambiante        | APDS-9960                                                   | aucun (message `E20`) |
| `Color`         | couleur                 | APDS-9960                                                   | aucun (message `E20`) |
| `Gesture`       | gestes de la main       | APDS-9960                                                   | aucun (message `E20`) |
| `Buttons`       | boutons                 | A, B et MENU sur le microcontrôleur, D-PAD sur le MCP23009E | idem                  |
| `Pad`           | pads P24, P25, P28, P29 | MCP23009E                                                   | MCP23009E             |
| `UsbFile`       | fichier du disque USB   | pont I²C du DAPLink                                         | pont I²C du DAPLink   |
| `Microphone`    | son                     | IMP34DT05                                                   | IMP34DT05             |

Quand la release est inconnue (message `E01`), la classe essaie chaque composant possible : pour la température, le BME280, puis le WSEN-HIDS, puis le WSEN-PADS ; pour la lumière, la couleur et les gestes, l'APDS-9960.

Plusieurs classes partagent un composant : `Accelerometer` et `Gyroscope` utilisent le même ISM330DL, `Magnetometer` et `Compass` le même LIS2MDL, `Distance` et `Proximity` le même VL53L1X, `Buttons` et `Pad` le même MCP23009E, `Light`, `Color` et `Gesture` le même APDS-9960. Le driver de ce composant n'est créé qu'une fois.

### Quand une fonction manque

Si le composant ne répond pas, ou si la release n'a pas la fonction, `begin()` renvoie `False`, un message s'affiche (voir [Les messages](#les-messages)), et les lectures, sans lever d'erreur, renvoient une valeur qui signale l'absence de mesure :

| Classe          | Lectures                                                                                                         | Valeur si la fonction manque                                                          |
| --------------- | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `Temperature`   | `read()` en °C                                                                                                   | `nan`                                                                                 |
| `Humidity`      | `read()` en % d'humidité relative, `dew_point()` en °C                                                           | `nan`                                                                                 |
| `Pressure`      | `read()` en hPa, `altitude()` en mètres                                                                          | `nan`                                                                                 |
| `Distance`      | `read()` en mm, `cm()` en cm                                                                                     | `-1`, et `nan` pour `cm()`                                                            |
| `Proximity`     | `read()`, de 0 à 255, `is_near()`                                                                                | `0`, `False`                                                                          |
| `Battery`       | `percent()` en %, `capacity()` et `full_capacity()` en mAh, `voltage()` en V, `current()` en mA, `is_charging()` | `0`, `0`, `nan`, `0`, `False`                                                         |
|                 | `health()` en %, `temperature()` en °C, `minutes_left()`                                                         | `0`, `nan`, `-1`                                                                      |
| `Accelerometer` | `read()` en g (les trois axes), `x()`, `y()`, `z()`, `strength()` en g, `is_shaken()`, `is_falling()`            | `nan`, et `False` pour `is_shaken()` et `is_falling()`                                |
|                 | `orientation()`                                                                                                  | `""`                                                                                  |
| `Gyroscope`     | `read()` en degrés par seconde (les trois axes), `x()`, `y()`, `z()`                                             | `nan`                                                                                 |
| `Magnetometer`  | `read()` en µT (les trois axes), `x()`, `y()`, `z()`, `strength()` en µT                                         | `nan`                                                                                 |
| `Compass`       | `heading()` en degrés, `direction()`                                                                             | `nan`, `""`                                                                           |
| `Light`         | `read()`, nombre brut du capteur                                                                                 | `0`                                                                                   |
| `Color`         | `read()`, qui renvoie `(r, g, b)`, `red()`, `green()`, `blue()`, nombres bruts                                   | `(0, 0, 0)`, `0`                                                                      |
| `Gesture`       | `read()`, le geste vu                                                                                            | `Gesture.NONE`                                                                        |
| `Buttons`       | `is_pressed()`, `was_pressed()`, `was_released()`, `wait_for_press()`                                            | les flèches du D-PAD restent relâchées (`False`) ; A, B et MENU fonctionnent toujours |
| `Pad`           | `set_input()`, `set_output()`, `read()`, `write()`                                                               | `read()` renvoie `0` ; les autres appels ne font rien                                 |
| `UsbFile`       | `set_name()`, `write_line()`, `clear()`                                                                          | `False`                                                                               |
| `Microphone`    | `read()` en dB SPL, `dbfs()`, `peak()`, `is_loud()`, `frequency()` en Hz, `readinto()`                           | `nan`, `nan`, `0`, `False`, `nan`, `0`                                                |

`read()` des classes du mouvement et du magnétomètre renvoie un `Vector`, qui regroupe les trois axes : `v = acceleration.read()`, puis `v.x`, `v.y` et `v.z`. Si la fonction manque, les trois valent `nan`.

`nan` (« not a number », pas de valeur) s'affiche `nan` dans la console ; `math.isnan(valeur)` le teste dans le programme.

Une fonction qui a échoué n'est pas réessayée avant un redémarrage du programme : ses lectures renvoient aussitôt leur valeur d'absence, sans nouveau message. Seul le microphone fait exception (voir [Microphone](../son/microphone.md#la-mémoire-et-larrêt)). Après avoir branché une batterie, par exemple, relancer le programme.

Le détail de chaque classe est donné dans sa page d'[Explorer la carte](../index.md), ou dans [LED, boutons et pads](../led-boutons/index.md) pour les boutons et les pads, et celui de l'écran sur la page [Écran](../ecran/index.md).

### Aller plus loin : les drivers partagés

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le driver partagé du composant. `Steami.is_v1c()` et `Steami.is_v1ab()` testent la release. `Steami.claim()` prépare le driver d'un composant à la première demande et indique s'il répond : `Status.OK` ou `Status.NOT_RESPONDING`. Le driver s'obtient par son accesseur, qui fait lui-même ce `claim()` et renvoie `None` si le composant ne répond pas (`from steami import Chip, Status, Steami`) :

| Composant           | Valeur pour `Steami.claim()` | Accesseur                 |
| ------------------- | ---------------------------- | ------------------------- |
| BME280              | `Chip.BME280`                | `Steami.bme280()`         |
| WSEN-HIDS           | `Chip.WSEN_HIDS`             | `Steami.wsen_hids()`      |
| WSEN-PADS           | `Chip.WSEN_PADS`             | `Steami.wsen_pads()`      |
| APDS-9960           | `Chip.APDS9960`              | `Steami.apds9960()`       |
| ISM330DL            | `Chip.ISM330DL`              | `Steami.ism330dl()`       |
| LIS2MDL             | `Chip.LIS2MDL`               | `Steami.lis2mdl()`        |
| VL53L1X             | `Chip.VL53L1X`               | `Steami.vl53l1x()`        |
| BQ27441             | `Chip.BQ27441`               | `Steami.bq27441()`        |
| MCP23009E           | `Chip.MCP23009E`             | `Steami.mcp23009e()`      |
| pont I²C du DAPLink | `Chip.DAPLINK`               | `Steami.daplink_bridge()` |

`Steami.daplink_flash()` donne le driver du fichier du disque USB, sur ce pont. Le microphone IMP34DT05 n'est pas sur le bus I²C : son driver partagé s'obtient avec `Steami.imp34dt05()`, qui le démarre et renvoie `None` s'il n'envoie aucun son (voir [Microphone](../son/microphone.md#avec-le-pilote-imp34dt05)).

Ce programme fait à la main l'essentiel de ce que fait `Temperature`, sans calibration ni repli sur le WSEN-PADS : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```python file=.external/micropython-steami-sample/examples/carte/drivers-partages/main.py

```

**Dossier** : <LienSample id="carte/drivers-partages" />.

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température : l'exemple `board_info.py` indique alors quel composant ne répond pas.

`Steami.has()` indique si la carte possède un composant pour une fonction : `Function.TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. Sur une V1c, `Steami.has(Function.LIGHT)` vaut `False` : la carte n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur qui renvoie `None` garde ce résultat jusqu'au redémarrage : le tester avant d'utiliser le driver (`capteur = Steami.bme280()`, puis `if capteur is not None:`). Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. L'écran partagé s'obtient avec `Steami.display()`, mais un programme passe d'ordinaire par `Screen` (voir [Écran](../ecran/index.md)).

Les classes par fonction utilisent ces mêmes drivers. Au démarrage d'une classe dont le composant a une calibration dans la zone de configuration (voir [Calibrations](#calibrations)), cette calibration est appliquée au driver partagé : ce driver renvoie alors des mesures calibrées. De même, une fois la classe `Accelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.

## Calibrations

La zone de configuration du DAPLink peut contenir une calibration de la température pour chaque capteur (clé `tc`), une de l'accéléromètre (`ca`), une du magnétomètre (`cm`) et une du microphone (`mi`). Ce sont les mêmes clés que celles de la bibliothèque Arduino : une calibration faite avec l'une sert à l'autre. Le tableau des clés, les outils qui mesurent et enregistrent ces calibrations et leurs précautions sont dans [Stockage : Les calibrations des capteurs](../fichiers/calibrations.md).

Les classes par fonction appliquent ces calibrations automatiquement, une fois par composant, à leur démarrage (`begin()` ou première mesure), même quand la release est forcée : le programme n'a rien à faire. `Steami.print_info()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Sans zone de configuration, ou sans calibration pour ce composant, les mesures ne changent pas. Le programme de [Capteurs : Calibration](../../reference/capteurs.md#calibration) indique quelles calibrations la carte a reçues.

`Steami.calibrate(Chip.BME280)` applique la calibration d'un composant sans passer par une classe (`Chip.ISM330DL` pour `ca`, `Chip.LIS2MDL` pour `cm`), et `Steami.calibrated(Chip.BME280)` indique si elle a été appliquée. Un driver créé dans le programme, comme `BME280(Steami.i2c())`, ne reçoit pas cette calibration : pour des mesures calibrées, utiliser une classe par fonction, ou le driver partagé (`Steami.bme280()`) après `Steami.calibrate(Chip.BME280)` (voir [Une calibration appliquée sans rien faire](../fichiers/calibrations.md#une-calibration-appliquée-sans-rien-faire)).

Une calibration s'écrit dans la zone de configuration avec le module `steami_config`, comme le code de révision (voir [Corriger le code de révision](#corriger-le-code-de-révision)). Pour la boussole, `calibrate(12, save=True)` de `Compass` ou de `Magnetometer` mesure la calibration, puis l'écrit sous la clé `cm` en gardant les autres réglages de la zone (voir [Enregistrer la calibration](../mouvement/boussole.md#enregistrer-la-calibration)).

## Forcer la release

Sur une carte dont le firmware DAPLink n'a pas de zone de configuration et dont aucun capteur ne répond, la release reste inconnue et le message `E01` s'affiche. Indiquer alors la release au programme, au début, avant la première classe :

```python norun
from steami import Steami

Steami.begin("V1c")  # ou "V1b", "V1a"
```

Une release forcée ne fait aucun échange sur le bus I²C, et remplace une release déjà reconnue. Une autre valeur que `"V1a"`, `"V1b"` ou `"V1c"` lève une erreur `ValueError`.

Ce programme complet force la release V1c, puis affiche la carte avec `print_info()`. Sur une V1a ou une V1b, la release forcée est fausse, puisqu'elle indique une V1c :

```python run
from steami import Steami

Steami.begin("V1c")
Steami.print_info()
```

La première ligne affichée est alors `[STeaMi] Board V1c (forced by Steami.begin())`. Les six composants de la V1c s'affichent `not tried`, puisque aucune classe ne les a encore demandés, et la dernière ligne est `GC9A01 screen not started`.

L'exemple `board_info.py` contient la même ligne, en commentaire (voir [Afficher la carte détectée](#afficher-la-carte-détectée)). Il n'y a pas d'équivalent au `#define STEAMI_BOARD_V1C` de l'Arduino : la release se force seulement par `Steami.begin()`.

## Utiliser ses propres drivers

Un programme peut aussi créer lui-même le driver d'un composant, sur le bus interne de la carte, que `Steami.i2c()` fournit (c'est `I2C("I2CINT")`, créé à son premier appel). Ce programme crée ainsi les drivers du fichier du disque USB, que `UsbFile` et `Steami.daplink_flash()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```python file=.external/micropython-steami-sample/examples/carte/mes-drivers/main.py

```

**Dossier** : <LienSample id="carte/mes-drivers" />.

Si le pont ne répond pas au démarrage, le programme écrit une fois « DAPLink non détecté » et s'arrête ; une lecture qui échoue ensuite n'écrit rien. Tous les drivers I²C de la bibliothèque se créent de la même façon (voir [Conventions de l'API](../../reference/conventions.md)). Le bus interne est unique : un programme ne crée pas un second `I2C` sur les mêmes broches, il passe par `Steami.i2c()`.

## Les messages

Les messages s'affichent dans la console, en anglais, sous la forme `[STeaMi] <classe>: <détail> (Exx)`. Après `[STeaMi]` vient le nom de la classe qui signale le problème : `SteamiBoard` pour la reconnaissance de la carte, ou une classe par fonction, comme `Temperature`. Chaque message ne s'affiche qu'une fois par classe. `Steami.last_error()` renvoie le dernier, même s'il n'a pas été affiché.

| Code  | Début du message                                                                                                                                                                                       | Cause                                                                                                                                                                                                                                                                            | Que faire                                                                                                                                                                                                                                                                                                                                 |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `E01` | `cannot tell which STeaMi this is`                                                                                                                                                                     | La zone de configuration ne donne pas de révision, et aucun capteur de la V1a, de la V1b ou de la V1c n'a répondu.                                                                                                                                                               | [Forcer la release](#forcer-la-release). Si la carte devrait être reconnue, vérifier avec l'exemple `board_info.py` les composants qui répondent.                                                                                                                                                                                         |
| `E02` | `unknown board revision <n> in the board config`                                                                                                                                                       | La zone de configuration contient un code que cette version de la bibliothèque ne connaît pas. La carte est alors reconnue à ses capteurs.                                                                                                                                       | Rien d'obligatoire : le programme fonctionne. Si le code est récent, mettre à jour le firmware MicroPython ; s'il est faux, [corriger le code de révision](#corriger-le-code-de-révision).                                                                                                                                                |
| `E10` | `the <composant> <capteur> (I2C 0x<adresse>) did not answer` ou `no <capteur> answered (<composants>)` ; pour le microphone, `the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound` | Le composant de la fonction n'a pas répondu. Le message le nomme, avec son adresse, ou liste les composants essayés quand il y en a plusieurs.                                                                                                                                   | Vérifier avec l'exemple `board_info.py` les composants qui répondent. Pour la batterie, brancher une batterie puis relancer le programme. Pour les boutons, A, B et MENU fonctionnent quand même.                                                                                                                                         |
| `E11` | `this STeaMi is set as a <release> (<source>), but its <composant> <capteur>`                                                                                                                          | La release a été forcée (`Steami.begin("V1c")`) ou lue dans la zone de configuration, et le capteur de cette release ne répond pas : la release indiquée est peut-être fausse. Ne concerne que la température, l'humidité, la pression, et la lumière, la couleur et les gestes. | Vérifier l'appel à `Steami.begin(…)` ou le code de révision de la zone de configuration ([le corriger](#corriger-le-code-de-révision) s'il est faux).                                                                                                                                                                                     |
| `E20` | `this STeaMi is a <release>, it has no <capteur>`                                                                                                                                                      | La fonction n'existe pas sur cette release. Seules `Light`, `Color` et `Gesture` l'affichent, sur une V1c : l'APDS-9960 n'existe que sur les V1a et V1b.                                                                                                                         | Tester la fonction avec `Steami.has()` avant de l'utiliser, ou utiliser une carte qui la possède.                                                                                                                                                                                                                                         |
| `E21` | `the driver <pilote> is not on this board`                                                                                                                                                             | Sur une V1a ou une V1b, le pilote `apds9960`, `wsen_hids` ou `wsen_pads` n'est pas installé : il n'est pas dans le firmware. La fonction se comporte comme si son composant ne répondait pas (`nan`, `0`, `(0, 0, 0)` ou `NONE`).                                                | Envoyer le programme avec le bouton **Essayer sur la carte** ou l'éditeur [STeaMi Python](../../outils/steami-python/index.md), qui installent le pilote, ou l'installer à la main (voir [mpremote](../../outils/mpremote/fichiers.md#les-pilotes-des-v1a-et-v1b), [Thonny](../../outils/thonny/fichiers.md#les-pilotes-des-v1a-et-v1b)). |
| `E30` | `cannot tell if this board is a V1a/V1b or a V1c`                                                                                                                                                      | `Screen` ne sait pas quel écran démarrer : la release reste inconnue (message `E01`). `error()` vaut alors `"unknown board"`.                                                                                                                                                    | [Forcer la release](#forcer-la-release), avec `Steami.begin("V1c")` (ou `"V1b"`) au début du programme.                                                                                                                                                                                                                                   |
| `E31` | `not enough RAM for the screen (<n> bytes in one block)` ; un message proche pour le microphone et la radio                                                                                            | L'image de l'écran (28 800 octets d'un seul bloc sur une V1c, 8 192 sur une V1a ou une V1b), les tampons du microphone ou la radio ne trouvent pas assez de mémoire vive. `error()` vaut alors `"no memory"`.                                                                    | Appeler `begin()` de `Screen` au tout début du programme, tant que la mémoire est encore libre (voir [Écran](../ecran/index.md#si-lécran-ne-démarre-pas)).                                                                                                                                                                                |

Il n'y a pas de message `E03` en MicroPython : en Arduino, il signale deux `#define` contradictoires, qui n'existent pas ici.

Quelques messages complets :

```text
[STeaMi] SteamiBoard: cannot tell which STeaMi this is: no V1a/V1b or V1c sensor answered. Call Steami.begin("V1c") (or "V1b", "V1a") at the start of the program. (E01)
[STeaMi] Battery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)
[STeaMi] Buttons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)
[STeaMi] Temperature: this STeaMi is set as a V1c (forced by Steami.begin()), but its BME280 temperature sensor (I2C 0x76) did not answer. Check Steami.begin() or the board config. (E11)
[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
[STeaMi] Color: this STeaMi is a V1c, it has no colour sensor (APDS-9960 is on V1a/V1b only). read() will return (0, 0, 0). (E20)
[STeaMi] Humidity: the driver wsen_hids is not on this board. Send the program from https://python.steami.cc to install it. (E21)
```

Dans `E11`, la source vaut `forced by Steami.begin()` ou `read from the board config`. Les classes qui partagent un composant affichent chacune leur propre message : sur une V1c, un programme qui démarre la lumière, la couleur et les gestes affiche trois messages `E20`.

`Steami.set_logger(None)` rend la bibliothèque silencieuse ; `Steami.set_logger(ma_fonction)` envoie chaque ligne à une fonction `ma_fonction(ligne)`, par exemple pour l'afficher sur l'écran.

### Corriger le code de révision

Le code de révision s'écrit une seule fois, par exemple par l'enseignant, avec la configuration que donne `Steami.config()` (module `steami_config`) : `config.board_revision = 131`, puis `config.save()`. `Steami.config()` renvoie `None` si le firmware DAPLink n'a pas de zone de configuration (le [mettre à jour](../../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)) ou si la zone est illisible. `save()` réécrit toute la zone : une lecture ratée pourrait effacer les calibrations. Les programmes prêts à lancer, un par release, et les précautions à prendre sont dans [Stockage : Modifier la configuration](../fichiers/configuration.md#modifier-la-configuration). Au démarrage suivant, la première ligne affiche `(read from the board config, revision 131)`.

## Étapes suivantes

- [Explorer la carte](../index.md) : un programme minimal pour chaque fonction, avec sa classe puis avec le driver du composant.
- [Écran](../ecran/index.md) : dessiner sur l'écran rond, avec `Screen` et ses widgets.
- [Conventions de l'API](../../reference/conventions.md) : ce que les drivers ont en commun.
- Le [README du paquet `steami`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/README.md), dans le dépôt micropython-steami-lib, liste toutes les méthodes de `Steami` et des classes par fonction.

## Voir aussi

- La même page [en Arduino](../../../arduino/explorer/avance/carte.md) et [en blocs](../../../blocs/explorer/avance/carte.md).
