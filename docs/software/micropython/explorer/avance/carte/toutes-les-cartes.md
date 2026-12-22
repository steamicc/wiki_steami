---
title: Un programme pour toutes les cartes
sidebar_position: 2
description: 'Le même programme sur V1a, V1b et V1c.'
---

<!-- cspell:ignore activites projets dbfs readinto -->

# Un programme pour toutes les cartes

Dix-sept classes lisent ou pilotent une fonction de la carte sans qu'il faille choisir le capteur : `Temperature`, `Humidity`, `Pressure`, `Distance`, `Proximity`, `Battery`, `Accelerometer`, `Gyroscope`, `Magnetometer`, `Compass`, `Light`, `Color`, `Gesture`, `Buttons`, `Pad`, `UsbFile` et `Microphone`. Chacune prend le composant qui sert cette fonction sur la release de la carte et partage le pilote que `Steami` a déjà créé. `Screen` fait de même pour l'écran : elle dessine sur le SSD1327 d'une V1a ou d'une V1b, ou sur le GC9A01 d'une V1c, et y place titres, valeurs et widgets (voir [Écran](/docs/software/micropython/explorer/ecran)). Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur une V1a, une V1b ou une V1c :

```python file=.external/micropython-steami-sample/examples/carte/toutes-les-cartes/main.py

```

**Dossier** : <LienSample id="carte/toutes-les-cartes" />.

Le programme n'appelle pas `Steami.begin()` : la première classe démarrée reconnaît la carte.

Ce programme écrit la release de la carte dans la console et sur l'écran, puis dit si la carte mesure la distance :

```python file=.external/micropython-steami-sample/examples/carte/version/main.py

```

**Dossier** : <LienSample id="carte/version" />.

`Steami.release_name()` donne la release en texte (`"V1c"`, ou `"unknown"` si aucun capteur n'a répondu), et `Steami.has(Function.DISTANCE)` dit si elle possède la fonction. Sur une V1c, la console écrit la ligne `[STeaMi] Board V1c (…)`, au démarrage de l'écran, puis `V1c`, et l'écran montre `V1c` en titre et « distance : oui » en bas. Le même programme existe [en blocs](/docs/software/blocs/explorer/avance/carte/toutes-les-cartes).

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](/docs/software/micropython/explorer), et la page [LED, boutons et pads](/docs/software/micropython/explorer/led-boutons) pour les boutons, les pads et la LED RGB, présente d'abord le programme de sa classe ; la page [Écran](/docs/software/micropython/explorer/ecran) fait de même pour l'écran, et la page [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb) pour le fichier du disque USB. La LED RGB a aussi sa classe, `Led`, sans `begin()` : la LED est sur trois broches du microcontrôleur, et il n'y a pas de composant à chercher. La classe `Radio`, qui échange des messages et des annonces entre cartes par Bluetooth, a la même forme commune (voir [Radio et Bluetooth](/docs/software/micropython/explorer/radio)).

Les exemples de la bibliothèque pour chaque classe sont présentés dans [Exemples STEAMI](/docs/software/micropython/reference/exemples/steami-board).

## La forme commune

Les dix-sept classes ont les mêmes méthodes :

| Méthode          | Rôle                                                                                                                                                                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `begin()`        | cherche le composant de la fonction et le démarre ; renvoie `False`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien                                                                                                                       |
| `is_available()` | `True` si `begin()` a réussi                                                                                                                                                                                                                                       |
| `status()`       | l'état de la fonction : `Status.NOT_STARTED` avant `begin()`, puis `Status.OK`, `Status.NOT_RESPONDING`, ou `Status.NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c) ; `Status.NO_MEMORY` aussi pour le microphone |
| `error()`        | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"`, `"not on this board"` ou `"no memory"` ; `""` (texte vide) quand tout va bien                                                                                                      |
| `chip()`         | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                  |

Créer l'objet d'une classe ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

## Quel composant pour quelle fonction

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

Plusieurs classes partagent un composant : `Accelerometer` et `Gyroscope` utilisent le même ISM330DL, `Magnetometer` et `Compass` le même LIS2MDL, `Distance` et `Proximity` le même VL53L1X, `Buttons` et `Pad` le même MCP23009E, `Light`, `Color` et `Gesture` le même APDS-9960. Le pilote de ce composant n'est créé qu'une fois.

## Quand une fonction manque

Si le composant ne répond pas, ou si la release n'a pas la fonction, `begin()` renvoie `False`, un message s'affiche (voir [Les messages](/docs/software/micropython/explorer/avance/carte/messages)), et les lectures, sans lever d'erreur, renvoient une valeur qui signale l'absence de mesure :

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

Une fonction qui a échoué n'est pas réessayée avant un redémarrage du programme : ses lectures renvoient aussitôt leur valeur d'absence, sans nouveau message. Seul le microphone fait exception (voir [Microphone](/docs/software/micropython/explorer/son/microphone#la-mémoire-et-larrêt)). Après avoir branché une batterie, par exemple, relancer le programme.

Le détail de chaque classe est donné dans sa page d'[Explorer la carte](/docs/software/micropython/explorer), ou dans [LED, boutons et pads](/docs/software/micropython/explorer/led-boutons) pour les boutons et les pads, et celui de l'écran sur la page [Écran](/docs/software/micropython/explorer/ecran).

## Aller plus loin : les pilotes partagés {#aller-plus-loin--les-drivers-partagés}

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le pilote partagé du composant. `Steami.is_v1c()` et `Steami.is_v1ab()` testent la release. `Steami.claim()` prépare le pilote d'un composant à la première demande et indique s'il répond : `Status.OK` ou `Status.NOT_RESPONDING`. Le pilote s'obtient par son accesseur, qui fait lui-même ce `claim()` et renvoie `None` si le composant ne répond pas (`from steami import Chip, Status, Steami`) :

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

`Steami.daplink_flash()` donne le pilote du fichier du disque USB, sur ce pont. Le microphone IMP34DT05 n'est pas sur le bus I²C : son pilote partagé s'obtient avec `Steami.imp34dt05()`, qui le démarre et renvoie `None` s'il n'envoie aucun son (voir [Microphone : avec le pilote du composant](/docs/software/micropython/explorer/son/microphone/pilote)).

Ce programme fait à la main l'essentiel de ce que fait `Temperature`, sans calibration ni repli sur le WSEN-PADS : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```python file=.external/micropython-steami-sample/examples/carte/drivers-partages/main.py

```

**Dossier** : <LienSample id="carte/drivers-partages" />.

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température : l'exemple `board_info.py` indique alors quel composant ne répond pas.

`Steami.has()` indique si la carte possède un composant pour une fonction : `Function.TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. Sur une V1c, `Steami.has(Function.LIGHT)` vaut `False` : la carte n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur qui renvoie `None` garde ce résultat jusqu'au redémarrage : le tester avant d'utiliser le pilote (`capteur = Steami.bme280()`, puis `if capteur is not None:`). Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. L'écran partagé s'obtient avec `Steami.display()`, mais un programme passe d'ordinaire par `Screen` (voir [Écran](/docs/software/micropython/explorer/ecran)).

Les classes par fonction utilisent ces mêmes pilotes. Au démarrage d'une classe dont le composant a une calibration dans la zone de configuration (voir [Calibrations](/docs/software/micropython/explorer/avance/carte#calibrations)), cette calibration est appliquée au pilote partagé : ce pilote renvoie alors des mesures calibrées. De même, une fois la classe `Accelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.
