---
title: Reconnaître la carte
sidebar_position: 0.5
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs -->

# Reconnaître la carte

Les releases V1a, V1b et V1c de la STeaMi n'ont pas les mêmes capteurs d'environnement ni le même écran (voir [Révisions de la carte](/docs/hardware/revisions)). La bibliothèque STeaMi fournit l'objet `Steami`, qui :

- reconnaît la release de la carte sur laquelle tourne le programme ;
- crée une seule fois, à la première demande, le driver des capteurs de la carte, de la jauge de batterie et de l'extenseur du D-PAD (voir [les drivers partagés](#aller-plus-loin--les-drivers-partagés)), sur le bus I²C interne, et le partage avec tout le programme ;
- signale les problèmes par de courts messages codés, comme `E01`.

Des classes par fonction s'appuient sur cet objet : `SteamiTemperature`, par exemple, lit la température avec le capteur de la carte, quelle que soit sa release. Il y en a pour les capteurs, le mouvement, la boussole, la lumière, le microphone, les boutons et l'écran (`SteamiDisplay`, et `SteamiScreen` pour mettre en page titres, valeurs et widgets). Un même programme peut ainsi tourner sur toutes les cartes. Les pages [Explorer la carte](../index.md) et [Écran](../ecran/index.md) donnent le programme de chaque classe ; cette page-ci décrit ce qu'elles ont en commun, la reconnaissance de la carte, les calibrations et les messages.

Les croquis de cette page qui tournent seuls sur la carte sont repris dans le dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), qui les compile pour la STeaMi et les republie sous licence GPL-3.0.

Si la compilation s'arrête sur un en-tête introuvable, par exemple `SteamiBoard.h: No such file or directory`, ou sur une fonction inconnue, la bibliothèque STeaMi installée est trop ancienne : la mettre à jour (voir [Bibliothèques STeaMi](../../demarrer/installation.md)).

## Afficher la carte détectée

L'exemple **Fichier → Exemples → STeaMi → STEAMI_BOARD → BoardInfo** affiche la release reconnue et l'état de chaque composant I²C de cette release. Le programme minimal est le suivant :

```cpp file=.external/arduino-steami-sample/examples/carte/carte-detectee/carte-detectee.ino

```

<EssayerExemple id="carte/carte-detectee" source="sample" />

Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : le programme n'écrit qu'une fois, au démarrage, et ses lignes partent avant l'ouverture du moniteur. Sur une V1c, le moniteur affiche :

```text
[STeaMi] Board V1c (detected: BME280 at 0x76)
BME280 0x76 not tried
ISM330DL 0x6B not tried
LIS2MDL 0x1E not tried
VL53L1X 0x29 not tried
BQ27441 0x55 not tried
MCP23009E 0x20 not tried
GC9A01 screen not started
```

La première ligne donne la release et la façon dont elle a été trouvée (voir [Comment la carte est reconnue](#comment-la-carte-est-reconnue)). Sur une carte dont la zone de configuration du DAPLink contient le code de révision, la parenthèse affiche `(read from the board config, revision 131)`. Si la zone existe sans code de révision, elle affiche `(detected: BME280 at 0x76, no revision in the board config)`, et `(detected: BME280 at 0x76)` seulement quand la bibliothèque n'a lu aucune zone de configuration. Si `Serial.begin()` a été appelé avant `Steami.begin()`, c'est `Steami.begin()` qui l'affiche et `printInfo()` ne la répète pas ; sinon, c'est `printInfo()` qui l'affiche. Les lignes suivantes listent les composants I²C de cette release avec leur adresse et leur état :

| État             | Signification                                                                                                                                                                                                                          |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `OK`             | le composant a répondu et son driver est prêt                                                                                                                                                                                          |
| `not responding` | le composant ne répond pas : absent, mal soudé ou non alimenté                                                                                                                                                                         |
| `not tried`      | aucune classe par fonction, ni `Steami.claim()`, ni l'accesseur de ce composant ne l'a encore demandé (voir [Un programme pour toutes les cartes](#un-programme-pour-toutes-les-cartes)) ; la reconnaissance de la carte ne compte pas |

La dernière ligne donne l'écran de la release, `GC9A01` sur une V1c, `SSD1327` sur une V1a ou une V1b, suivi de son état : `OK`, `not started` tant que le programme n'a pas démarré l'écran, `unknown board` si la release est inconnue, `no memory` si la mémoire manque pour l'image de l'écran couleur, sinon `not available`.

Un composant dont la calibration a été appliquée affiche en plus `, calibrated` (voir [Calibrations](#calibrations)).

L'exemple BoardInfo essaie d'abord chaque composant possible de chaque fonction : ses lignes affichent donc `OK` ou `not responding`, même quand la release est inconnue (message `E01`).

## Comment la carte est reconnue

`Steami.begin()` cherche la release une seule fois, dans cet ordre :

1. **Une release forcée** par le programme (voir [Forcer la release](#forcer-la-release)).
2. **Le code de révision** écrit dans la zone de configuration du DAPLink, par exemple `131` pour une V1c de série (voir [Identifier sa version](/docs/hardware/revisions#identifier-sa-version)). Il n'est lu que si le firmware DAPLink de la carte possède une zone de configuration.
3. **Les capteurs présents** sur le bus I²C interne : le BME280 désigne une V1c ; le WSEN-HIDS, le WSEN-PADS ou l'APDS-9960 désignent une V1a ou une V1b.

Les capteurs ne permettent pas de distinguer une V1a d'une V1b : la release s'affiche alors `V1a/V1b`. Pour ce que fait la bibliothèque, ces deux releases sont identiques.

La fin de la première ligne indique la source de la réponse :

| Fin de la première ligne                     | Source                                       |
| -------------------------------------------- | -------------------------------------------- |
| `(forced by Steami.begin())`                 | release forcée dans `setup()`                |
| `(forced by STEAMI_BOARD_V1C)`               | release forcée par un `#define`              |
| `(read from the board config, revision 131)` | code de révision de la zone de configuration |
| `(detected: BME280 at 0x76)`                 | capteur trouvé sur le bus I²C interne        |
| `(nothing detected)`                         | release inconnue (message `E01`)             |

Quand la zone de configuration se lit mais ne contient pas de code de révision, `(detected: …)` et `(nothing detected)` se terminent par `, no revision in the board config`, par exemple `(detected: BME280 at 0x76, no revision in the board config)`. Sans cette mention, la bibliothèque n'a lu aucune zone de configuration : le firmware DAPLink n'en a pas (le [mettre à jour](../../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)), le pont DAPLink ne répond pas, ou la zone est illisible. Une fois le code [écrit dans la zone](#corriger-le-code-de-révision), la carte est reconnue sans interroger ses capteurs.

Un code de révision d'indice 0 ajoute `, prototype` : `(read from the board config, revision 130, prototype)`.

## Un programme pour toutes les cartes

Dix-sept classes lisent ou pilotent une fonction de la carte sans qu'il faille choisir le capteur : `SteamiTemperature`, `SteamiHumidity`, `SteamiPressure`, `SteamiDistance`, `SteamiProximity`, `SteamiBattery`, `SteamiAccelerometer`, `SteamiGyroscope`, `SteamiMagnetometer`, `SteamiCompass`, `SteamiLight`, `SteamiColor`, `SteamiGesture`, `SteamiButtons`, `SteamiPad`, `SteamiUsbFile` et `SteamiMicrophone`. Chacune prend le composant qui sert cette fonction sur la release de la carte, et partage le driver que `Steami` a déjà créé. `SteamiDisplay` fait de même pour l'écran : elle dessine sur le SSD1327 d'une V1a ou d'une V1b, ou sur le GC9A01 d'une V1c ; `SteamiScreen`, qui en hérite, y place titres, valeurs et widgets (voir [Écran](../ecran/index.md)). Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur une V1a, une V1b ou une V1c :

```cpp file=.external/arduino-steami-sample/examples/carte/toutes-les-cartes/toutes-les-cartes.ino

```

<EssayerExemple id="carte/toutes-les-cartes" source="sample" />

Le programme n'appelle pas `Steami.begin()` : la première classe démarrée reconnaît la carte.

Ce croquis écrit la révision de la carte dans la console et sur l'écran, puis dit si la carte mesure la distance :

```cpp file=.external/arduino-steami-sample/examples/carte/version/version.ino

```

<EssayerExemple id="carte/version" source="sample" />

`Steami.releaseName()` donne la release en texte, et `Steami.has(SteamiFunction::DISTANCE)` dit si elle possède la fonction. Sur une V1c, le moniteur série écrit `V1c` et l'écran montre `V1c` en titre et « distance : oui » en bas :

![Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas](/img/software/blocs/carte-version-v1c.webp)

Le croquis ne s'exécute qu'une fois, et la console n'écrit la release qu'à ce moment : ouvrir le moniteur série après le démarrage ne montre rien, un appui sur Reset le relance.

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](../index.md), et la page [LED, boutons et pads](../led-boutons/index.md) pour les boutons et les pads, commence par le programme de sa classe : [mouvement](../mouvement/index.md), [boussole](../mouvement/boussole.md), [distance et proximité](../distance.md), [boutons](../led-boutons/boutons.md), [pads](../led-boutons/pads.md), [batterie](../batterie.md), [pression, humidité et température](../environnement.md), [lumière, couleur et gestes](../lumiere.md), [microphone](../son/microphone.md) ; la page [Écran](../ecran/index.md) fait de même pour l'écran, et la page [Stockage](../fichiers/disque-usb.md) pour le fichier du disque USB. La LED RGB a aussi sa classe, `SteamiLed`, sans `begin()` : la LED est sur trois broches du microcontrôleur, et il n'y a pas de composant à chercher (voir [LEDs](../led-boutons/leds.md)).

Chaque classe a aussi un exemple prêt à téléverser, dans **Fichier → Exemples → STeaMi → STEAMI_BOARD** : **Temperature**, **Humidity**, **Pressure**, **Distance**, **Proximity**, **Battery**, **Accelerometer**, **Gyroscope**, **Magnetometer**, **Compass**, **Light**, **Color**, **Gesture**, **Buttons**, **Pads**, **UsbFile**, **Microphone** et **Led**.

### La forme commune

Les dix-sept classes ont les mêmes méthodes :

| Méthode         | Rôle                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`       | cherche le composant de la fonction et le démarre ; renvoie `false`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien, sauf pour le microphone : son `begin()` redémarre le driver partagé s'il a été arrêté (voir [Microphone](../son/microphone.md#la-mémoire-et-larrêt)).                                                                                                              |
| `isAvailable()` | `true` si `begin()` a réussi                                                                                                                                                                                                                                                                                                                                                                                     |
| `status()`      | l'état de la fonction : `SteamiStatus::NOT_STARTED` avant `begin()` (et, pour le microphone, après `end()`), puis `OK`, `NOT_RESPONDING`, ou `NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c). Le type `SteamiStatus` a d'autres valeurs (`UNKNOWN_BOARD`, `NO_MEMORY`), mais les dix-sept classes ne les renvoient jamais, même quand la release est inconnue. |
| `error()`       | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"` ou `"not on this board"` ; `""` (texte vide) quand tout va bien                                                                                                                                                                                                                                                                   |
| `chip()`        | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                                                                                                                                                                |

Une classe se déclare en variable globale : sa déclaration ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

### Quel composant pour quelle fonction

| Classe                | Mesure                  | V1a / V1b                                                   | V1c                   |
| --------------------- | ----------------------- | ----------------------------------------------------------- | --------------------- |
| `SteamiTemperature`   | température             | WSEN-HIDS, sinon WSEN-PADS                                  | BME280                |
| `SteamiHumidity`      | humidité                | WSEN-HIDS                                                   | BME280                |
| `SteamiPressure`      | pression, altitude      | WSEN-PADS                                                   | BME280                |
| `SteamiDistance`      | distance                | VL53L1X                                                     | VL53L1X               |
| `SteamiProximity`     | proximité               | VL53L1X                                                     | VL53L1X               |
| `SteamiBattery`       | batterie                | BQ27441                                                     | BQ27441               |
| `SteamiAccelerometer` | accélération            | ISM330DL                                                    | ISM330DL              |
| `SteamiGyroscope`     | vitesse de rotation     | ISM330DL                                                    | ISM330DL              |
| `SteamiMagnetometer`  | champ magnétique        | LIS2MDL                                                     | LIS2MDL               |
| `SteamiCompass`       | cap                     | LIS2MDL                                                     | LIS2MDL               |
| `SteamiLight`         | lumière ambiante        | APDS-9960                                                   | aucun (message `E20`) |
| `SteamiColor`         | couleur                 | APDS-9960                                                   | aucun (message `E20`) |
| `SteamiGesture`       | gestes de la main       | APDS-9960                                                   | aucun (message `E20`) |
| `SteamiButtons`       | boutons                 | A, B et MENU sur le microcontrôleur, D-PAD sur le MCP23009E | idem                  |
| `SteamiPad`           | pads P24, P25, P28, P29 | MCP23009E                                                   | MCP23009E             |
| `SteamiUsbFile`       | fichier du disque USB   | pont I²C du DAPLink                                         | pont I²C du DAPLink   |
| `SteamiMicrophone`    | son                     | IMP34DT05                                                   | IMP34DT05             |

Quand la release est inconnue (message `E01`), la classe essaie chaque composant possible : pour la température, le BME280, puis le WSEN-HIDS, puis le WSEN-PADS ; pour la lumière, la couleur et les gestes, l'APDS-9960.

Plusieurs classes partagent un composant : `SteamiAccelerometer` et `SteamiGyroscope` utilisent le même ISM330DL, `SteamiMagnetometer` et `SteamiCompass` le même LIS2MDL, `SteamiDistance` et `SteamiProximity` le même VL53L1X, `SteamiButtons` et `SteamiPad` le même MCP23009E, `SteamiLight`, `SteamiColor` et `SteamiGesture` le même APDS-9960. Le driver de ce composant n'est créé qu'une fois.

### Quand une fonction manque

Si le composant ne répond pas, ou si la release n'a pas la fonction, `begin()` renvoie `false`, un message s'affiche (voir [Les messages](#les-messages)), et les lectures renvoient une valeur qui signale l'absence de mesure :

| Classe                | Lectures                                                                                              | Valeur si la fonction manque                                                          |
| --------------------- | ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `SteamiTemperature`   | `read()` en °C                                                                                        | `NAN`                                                                                 |
| `SteamiHumidity`      | `read()` en % d'humidité relative, `dewPoint()` en °C                                                 | `NAN`                                                                                 |
| `SteamiPressure`      | `read()` en hPa, `altitude()` en mètres                                                               | `NAN`                                                                                 |
| `SteamiDistance`      | `read()` en mm, `cm()` en cm                                                                          | `-1`, et `NAN` pour `cm()`                                                            |
| `SteamiProximity`     | `read()`, de 0 à 254, `isNear()`                                                                      | `0`, `false`                                                                          |
| `SteamiBattery`       | `percent()` en %, `voltage()` en V, `current()` en mA, `isCharging()`                                 | `0`, `NAN`, `0`, `false`                                                              |
|                       | `capacity()` et `fullCapacity()` en mAh, `health()` en %, `temperature()` en °C, `minutesLeft()`      | `0`, `0`, `0`, `NAN`, `-1`                                                            |
| `SteamiAccelerometer` | `read()` en g (les trois axes), `x()`, `y()`, `z()`, `strength()` en g, `isShaken()`, `isFalling()`   | `NAN`, et `false` pour `isShaken()` et `isFalling()`                                  |
|                       | `orientation()`                                                                                       | `""`                                                                                  |
| `SteamiGyroscope`     | `read()` en degrés par seconde (les trois axes), `x()`, `y()`, `z()`                                  | `NAN`                                                                                 |
| `SteamiMagnetometer`  | `read()` en µT (les trois axes), `x()`, `y()`, `z()`, `strength()` en µT                              | `NAN`                                                                                 |
| `SteamiCompass`       | `heading()` en degrés, `direction()`                                                                  | `NAN`, `""`                                                                           |
| `SteamiLight`         | `read()`, nombre brut du capteur                                                                      | `0`                                                                                   |
| `SteamiColor`         | `read(r, g, b)`, `red()`, `green()`, `blue()`, nombres bruts                                          | `false` (et trois `0`), `0`                                                           |
| `SteamiGesture`       | `read()`, le geste vu                                                                                 | `SteamiGesture::NONE`                                                                 |
| `SteamiButtons`       | `isPressed()`, `wasPressed()`, `wasReleased()`, `waitForPress()`                                      | les flèches du D-PAD restent relâchées (`false`) ; A, B et MENU fonctionnent toujours |
| `SteamiPad`           | `setInput()`, `setOutput()`, `read()`, `write()`                                                      | `false`, `false`, `0`, `false`                                                        |
| `SteamiUsbFile`       | `setName()`, `writeLine()`, `clear()`                                                                 | `false`                                                                               |
| `SteamiMicrophone`    | `read()` en dB SPL, `dbfs()`, `peak()`, `levelReady()`, `isLoud()`, `frequency()` en Hz, `readInto()` | `NAN`, `NAN`, `0`, `false`, `false`, `NAN`, `0`                                       |

`read()` des classes du mouvement et du magnétomètre renvoie un `SteamiVector`, qui regroupe les trois axes : `SteamiVector v = acceleration.read();`, puis `v.x`, `v.y` et `v.z`.

`NAN` (« not a number », pas de valeur) s'affiche `nan` sur le moniteur série ; `isnan(valeur)` le teste dans le programme.

Une fonction qui a échoué n'est pas réessayée avant un redémarrage de la carte : ses lectures renvoient aussitôt leur valeur d'absence, sans nouveau message. Seul le microphone fait exception : `end()` remet l'objet à son état de départ, et sa lecture suivante essaie de nouveau (voir [Microphone](../son/microphone.md#la-mémoire-et-larrêt)). Après avoir branché une batterie, par exemple, appuyer sur le bouton Reset. Si `begin()` a renvoyé `false` sans message visible, ouvrir le moniteur série puis appuyer sur Reset pour lire le message (voir [Les messages](#les-messages)).

Le détail de chaque classe (décalage de `setOffset()`, altitude avec la pression du jour, point de rosée, proximité, ±8 g, `isShaken()`, orientation et chute, nombres bruts de la lumière et de la couleur, gestes, `E20` sur une V1c, cap et calibration de la boussole, anti-rebond des boutons) est donné dans sa page d'[Explorer la carte](../index.md), ou dans [LED, boutons et pads](../led-boutons/index.md) pour les boutons : [mouvement](../mouvement/index.md), [boussole](../mouvement/boussole.md), [distance](../distance.md), [boutons et D-PAD](../led-boutons/boutons.md), [batterie](../batterie.md), [pression, humidité et température](../environnement.md), [lumière, couleur et gestes](../lumiere.md), [microphone](../son/microphone.md), et celui de l'écran sur la page [Écran](../ecran/index.md).

### Aller plus loin : les drivers partagés

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le driver partagé du composant. `Steami.isV1c()` et `Steami.isV1ab()` testent la release. `Steami.claim()` prépare le driver d'un composant à la première demande et indique s'il répond : `SteamiStatus::OK` ou `SteamiStatus::NOT_RESPONDING`. Le driver s'obtient par son accesseur, qui fait lui-même ce `claim()` :

| Composant | Valeur pour `Steami.claim()` | Accesseur            |
| --------- | ---------------------------- | -------------------- |
| BME280    | `SteamiChip::BME280`         | `Steami.bme280()`    |
| WSEN-HIDS | `SteamiChip::WSEN_HIDS`      | `Steami.wsenHids()`  |
| WSEN-PADS | `SteamiChip::WSEN_PADS`      | `Steami.wsenPads()`  |
| APDS-9960 | `SteamiChip::APDS9960`       | `Steami.apds9960()`  |
| ISM330DL  | `SteamiChip::ISM330DL`       | `Steami.ism330dl()`  |
| LIS2MDL   | `SteamiChip::LIS2MDL`        | `Steami.lis2mdl()`   |
| VL53L1X   | `SteamiChip::VL53L1X`        | `Steami.vl53l1x()`   |
| BQ27441   | `SteamiChip::BQ27441`        | `Steami.bq27441()`   |
| MCP23009E | `SteamiChip::MCP23009E`      | `Steami.mcp23009e()` |

Le microphone IMP34DT05 n'est pas sur le bus I²C : `Steami.claim()` ne le sert pas. Son driver partagé s'obtient avec `steamiImp34dt05()`, de `<SteamiMicrophone.h>`, qui le démarre et renvoie `nullptr` s'il n'envoie aucun son (voir [Microphone](../son/microphone.md#avec-le-driver-imp34dt05)).

Ce programme fait à la main ce que fait `SteamiTemperature` : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```cpp file=.external/arduino-steami-sample/examples/carte/drivers-partages/drivers-partages.ino

```

<EssayerExemple id="carte/drivers-partages" source="sample" />

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température : l'exemple BoardInfo indique alors quel composant ne répond pas.

`Steami.has()` indique si la carte possède un composant pour une fonction : `TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur renvoie `nullptr`, un pointeur vide, si le composant ne répond pas ; ce résultat est gardé jusqu'au redémarrage. Il faut le tester avant d'utiliser `->`, sinon le programme plante : `SteamiBME280* capteur = Steami.bme280(); if (capteur != nullptr) { … }`. Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. Les écrans ne sont pas partagés par `Steami` : ils se pilotent avec leur driver, `SteamiSSD1327` ou `SteamiGC9A01` (voir [Écran](../ecran/pilotes.md)).

Les classes par fonction utilisent ces mêmes drivers. Au démarrage d'une classe de température, d'humidité, de pression, du mouvement, du magnétomètre, de la boussole ou du microphone, si la zone de configuration contient une calibration pour son composant (voir [Calibrations](#calibrations)), elle est appliquée au driver partagé. Ce driver renvoie alors des mesures calibrées, et une calibration que le programme avait faite plus tôt sur ce driver, comme un `calibrateTemperature()`, est remplacée. Pour le magnétomètre, seuls le cap (`headingFlatOnly()`) et `calibratedField()` profitent de la calibration : `magneticFieldUt()` et `magnitudeUt()` de `Steami.lis2mdl()` restent non corrigés, et `SteamiMagnetometer` donne le champ calibré en µT. De même, une fois la classe `SteamiAccelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.

## Calibrations

La zone de configuration du DAPLink peut contenir une calibration de la température pour chaque capteur (clé `tc`). Ses clés sont les mêmes que celles de la bibliothèque MicroPython [`steami_config`](../../../reference/daplink/api-micropython.md#steamiconfig) :

| Clé   | Composant |
| ----- | --------- |
| `bme` | BME280    |
| `hid` | WSEN-HIDS |
| `pad` | WSEN-PADS |

Elle peut aussi contenir une calibration de l'accéléromètre, une du magnétomètre et une du microphone :

| Clé  | Contenu                                                                               | Composant (classes)                             |
| ---- | ------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `ca` | décalages `ox`, `oy`, `oz` en g                                                       | ISM330DL (`SteamiAccelerometer`)                |
| `cm` | décalages `hx`, `hy`, `hz` en valeurs brutes du capteur, et échelles `sx`, `sy`, `sz` | LIS2MDL (`SteamiMagnetometer`, `SteamiCompass`) |
| `mi` | décalage `o` du niveau sonore, en dB                                                  | IMP34DT05 (`SteamiMicrophone`)                  |

`SteamiMagnetometer` ne retire que les décalages `hx`, `hy` et `hz` ; `SteamiCompass` utilise aussi les échelles `sx`, `sy` et `sz` pour le cap. L'exemple [calibrate_microphone](../../reference/exemples/steami-config/calibrations.md#calibrate_microphone) la mesure d'après un sonomètre.

Les classes par fonction appliquent ces calibrations automatiquement, dans `begin()`, une fois par composant, même quand la release est forcée : le programme n'a rien à faire. `Steami.printInfo()` ajoute alors `, calibrated` à la ligne du composant, par exemple `BME280 0x76 OK, calibrated`. Sans zone de configuration, ou sans calibration pour ce composant, les mesures ne changent pas. Le microphone reçoit la sienne au démarrage de son driver partagé, par `SteamiMicrophone::begin()` ou `steamiImp34dt05()` ; `printInfo()` n'a pas de ligne pour lui.

`Steami.calibrate(SteamiChip::BME280)` applique la calibration d'un composant sans passer par une classe (`SteamiChip::ISM330DL` pour `ca`, `SteamiChip::LIS2MDL` pour `cm`), et `Steami.calibrated(SteamiChip::BME280)` indique si elle a été appliquée. `Steami.calibrate(SteamiChip::IMP34DT05)`, pour `mi`, renvoie `false` tant que le microphone n'a pas démarré.

Un driver créé dans le programme, comme `SteamiBME280 bme(Steami.wire());` dans [Explorer la carte](../index.md), ne reçoit pas cette calibration : pour des températures calibrées, utiliser une classe par fonction, ou le driver partagé (`Steami.bme280()`) après `Steami.calibrate(SteamiChip::BME280)`.

Une calibration s'écrit dans la zone de configuration comme le code de révision (voir [Corriger le code de révision](#corriger-le-code-de-révision)), avec `config->setTemperatureCalibration(STEAMI_CONFIG_SENSOR_BME280, gain, offset)` avant `config->save()` : la température corrigée vaut `mesure × gain + offset`. Les calibrations `ca`, `cm` et `mi` s'écrivent de même, avec `config->setAccelerometerCalibration(ox, oy, oz)`, `config->setMagnetometerCalibration(hx, hy, hz, sx, sy, sz)` et `config->setMicrophoneCalibration(o)`. Pour la boussole, `calibrate(12, true)` de `SteamiCompass` ou de `SteamiMagnetometer` mesure la calibration, puis l'écrit sous la clé `cm` en gardant les autres réglages de la zone (voir [Enregistrer la calibration](../mouvement/boussole.md#enregistrer-la-calibration)).

## Forcer la release

Sur une carte dont le firmware DAPLink n'a pas de zone de configuration et dont aucun capteur ne répond, la release reste inconnue et le message `E01` s'affiche. On peut alors indiquer la release au programme, avec un `#define` placé **avant** l'`#include` :

```cpp
#define STEAMI_BOARD_V1C  // ou STEAMI_BOARD_V1B, STEAMI_BOARD_V1A
#include <SteamiBoard.h>
```

ou dans `setup()`, ce qui l'emporte sur le `#define` :

```cpp
Steami.begin(SteamiRelease::V1C);
```

Une release forcée ne fait aucun échange sur le bus I²C.

Ce programme complet force la release V1c, puis affiche la carte comme `printInfo()` le fait d'habitude. Sur une V1a ou une V1b, la release forcée est fausse, puisqu'elle indique une V1c :

```cpp file=.external/arduino-steami-sample/examples/carte/forcer-release/forcer-release.ino

```

<EssayerExemple id="carte/forcer-release" source="sample" />

La première ligne affichée est alors `[STeaMi] Board V1c (forced by Steami.begin())`.

Les messages `E01` et `E03` disent de placer le `#define` avant `#include <STeaMi.h>`, l'en-tête qui inclut tous les drivers ; il fonctionne de la même façon avant `#include <SteamiBoard.h>`. Un seul `#define STEAMI_BOARD_…` par programme : deux `#define` différents placés avant l'`#include` arrêtent la compilation sur l'erreur `Define only one of STEAMI_BOARD_V1A, STEAMI_BOARD_V1B, STEAMI_BOARD_V1C.` Un `#define` placé après l'`#include` est ignoré sans message, y compris dans un second onglet `.ino`, que l'IDE ajoute après l'onglet principal.

## Utiliser ses propres drivers

Un programme peut aussi créer lui-même le driver d'un composant, sur le bus de la carte, `Steami.wire()`. Ce driver peut être une variable globale : `Steami.wire()` crée et démarre le bus I²C interne à son premier appel. Ce programme crée ainsi les drivers du [fichier du disque USB](../fichiers/disque-usb.md), que `SteamiUsbFile` et `Steami.daplinkBridge()` partagent d'ordinaire, et affiche chaque seconde le nom du fichier, sans le modifier :

```cpp file=.external/arduino-steami-sample/examples/carte/mes-drivers/mes-drivers.ino

```

<EssayerExemple id="carte/mes-drivers" source="sample" />

Tous les drivers I²C de la bibliothèque se créent de la même façon, et tous ses exemples qui utilisent le bus interne passent par `Steami.wire()` (voir [Le bus I²C interne](../../demarrer/installation.md#le-bus-ic-interne)).

Deux objets `TwoWire` sur le bus interne ne fonctionnent pas ensemble : seul le dernier démarré répond, et les échanges de l'autre échouent sans message d'erreur. Un programme ne doit donc pas créer son propre `TwoWire` sur les broches `I2C_INT_SDA` et `I2C_INT_SCL` : il utilise `Steami.wire()`.

## Les messages

Les messages s'affichent sur le moniteur série, en anglais, sous la forme `[STeaMi] <classe>: <détail> (Exx)`. Après `[STeaMi]` vient le nom de la classe qui signale le problème : `SteamiBoard` pour la reconnaissance de la carte, ou une classe par fonction, comme `SteamiTemperature`. Chaque message ne s'affiche qu'une fois par classe, au démarrage du programme, souvent avant l'ouverture du moniteur série : ouvrir le moniteur à 115200 bauds, puis appuyer sur le bouton Reset de la carte pour le voir. `Steami.lastError()` renvoie le dernier, et `Steami.printInfo()` le répète s'il n'a pas pu s'afficher, par exemple parce que `Serial.begin()` n'avait pas encore été appelé.

| Code  | Début du message                                                                                                                                                                                       | Cause                                                                                                                                                                                                                                                                                                                                                                                 | Que faire                                                                                                                                                                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `E01` | `cannot tell which STeaMi this is`                                                                                                                                                                     | La zone de configuration ne donne pas de révision, et aucun capteur de la V1a, de la V1b ou de la V1c n'a répondu.                                                                                                                                                                                                                                                                    | [Forcer la release](#forcer-la-release). Si la carte devrait être reconnue, vérifier avec l'exemple BoardInfo les composants qui répondent.                                                                                                           |
| `E02` | `unknown board revision <n> in the board config`                                                                                                                                                       | La zone de configuration contient un code que cette version de la bibliothèque ne connaît pas, par exemple le `3` écrit par d'anciens exemples. La carte est alors reconnue à ses capteurs.                                                                                                                                                                                           | Rien d'obligatoire : le programme fonctionne. Si le code est récent, mettre à jour la bibliothèque STeaMi ; s'il est faux, [corriger le code de révision](#corriger-le-code-de-révision).                                                             |
| `E03` | `two different STEAMI_BOARD_ defines in this sketch`                                                                                                                                                   | Deux fichiers compilés séparément (par exemple le `.ino` et un `.cpp` du projet) forcent deux releases différentes avec `#define`.                                                                                                                                                                                                                                                    | Garder un seul `#define STEAMI_BOARD_…` dans tout le projet, avant l'`#include`.                                                                                                                                                                      |
| `E10` | `the <composant> <capteur> (I2C 0x<adresse>) did not answer` ou `no <capteur> answered (<composants>)` ; pour le microphone, `the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound` | Le composant de la fonction n'a pas répondu. Le message le nomme, avec son adresse, ou liste les composants essayés quand il y en a plusieurs.                                                                                                                                                                                                                                        | Vérifier avec l'exemple BoardInfo les composants qui répondent. Pour la batterie, brancher une batterie puis appuyer sur Reset : une fonction qui a échoué n'est réessayée qu'au redémarrage. Pour les boutons, A, B et MENU fonctionnent quand même. |
| `E11` | `this STeaMi is set as a <release> (<source>), but its <composant> <capteur>`                                                                                                                          | La release a été forcée (`#define` ou `Steami.begin(…)`) ou lue dans la zone de configuration, et le capteur de cette release ne répond pas : la release indiquée est peut-être fausse. Ne concerne que les fonctions dont le composant change avec la release : la température, l'humidité, la pression, et la lumière, la couleur et les gestes (APDS-9960 d'une V1a ou d'une V1b). | Vérifier le `#define`, l'appel à `Steami.begin(…)` ou le code de révision de la zone de configuration ([le corriger](#corriger-le-code-de-révision) s'il est faux).                                                                                   |
| `E20` | `this STeaMi is a <release>, it has no <capteur>`                                                                                                                                                      | La fonction n'existe pas sur cette release. Seules `SteamiLight`, `SteamiColor` et `SteamiGesture` l'affichent, sur une V1c : l'APDS-9960 n'existe que sur les V1a et V1b. Les autres fonctions existent sur toutes les releases.                                                                                                                                                     | Tester la fonction avec `Steami.has()` avant de l'utiliser, ou utiliser une carte qui la possède.                                                                                                                                                     |
| `E30` | `cannot tell if this board is a V1a/V1b or a V1c`                                                                                                                                                      | `SteamiDisplay` (ou `SteamiScreen`) ne sait pas quel écran démarrer : la release reste inconnue (message `E01`). `error()` vaut alors `unknown board`.                                                                                                                                                                                                                                | [Forcer la release](#forcer-la-release), avec `#define STEAMI_BOARD_V1C` (ou `V1B`) avant l'`#include`.                                                                                                                                               |
| `E31` | `not enough RAM for the colour screen (115200 bytes in one block)`                                                                                                                                     | Sur une V1c, l'image de l'écran couleur demande 115 200 octets de mémoire vive d'un seul bloc, que `SteamiDisplay` (ou `SteamiScreen`) ne trouve pas. `error()` vaut alors `no memory`.                                                                                                                                                                                               | Appeler `begin()` de `SteamiDisplay` (ou `SteamiScreen`) au tout début de `setup()`, tant que la mémoire est encore libre (voir [Écran](../ecran/index.md#si-lécran-ne-démarre-pas)).                                                                 |

Quelques messages complets :

```text
[STeaMi] SteamiTemperature: the BME280 temperature sensor (I2C 0x76) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiTemperature: no temperature sensor answered (WSEN-HIDS, WSEN-PADS). Check the board or try another one. (E10)
[STeaMi] SteamiBattery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)
[STeaMi] SteamiAccelerometer: the ISM330DL accelerometer (I2C 0x6B) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiCompass: the LIS2MDL compass (I2C 0x1E) did not answer. Check the board or try another one. (E10)
[STeaMi] SteamiButtons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)
[STeaMi] SteamiMicrophone: the IMP34DT05 microphone (PDM, MIC_CLK PA3 / MIC_IN PA10) sent no sound. Check the board or try another one. (E10)
[STeaMi] SteamiTemperature: this STeaMi is set as a V1c (forced by Steami.begin()), but its BME280 temperature sensor (I2C 0x76) did not answer. Check the #define, Steami.begin() or the board config. (E11)
[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)
[STeaMi] SteamiColor: this STeaMi is a V1c, it has no colour sensor (APDS-9960 is on V1a/V1b only). read() will return false. (E20)
[STeaMi] SteamiGesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)
```

Dans `E11`, la source vaut `forced by Steami.begin()`, `forced by #define` ou `read from the board config`. `E20` a la forme `this STeaMi is a <release>, it has no <capteur> (<composant> is on <autre release> only).`, suivie de la valeur que renverront les lectures. Les classes qui partagent un composant affichent chacune leur propre message : sur une V1c, un programme qui démarre la lumière, la couleur et les gestes affiche trois messages `E20`.

`Steami.setLogger(nullptr)` rend la bibliothèque silencieuse ; `Steami.setLogger(maFonction)` envoie chaque ligne à une fonction `void maFonction(const char* ligne)`, par exemple pour l'afficher sur l'écran.

### Corriger le code de révision

:::warning
`save()` réécrit toute la zone de configuration. Si la carte a des calibrations, téléverser d'abord l'exemple **STeaMi → STEAMI_CONFIG → show_config** et vérifier qu'elles s'affichent : une lecture ratée ressemble à une zone vide, et `save()` effacerait alors les calibrations.
:::

Le code de révision s'écrit une seule fois, par exemple par l'enseignant. Choisir le code de la carte dans le tableau [Identifier sa version](/docs/hardware/revisions#identifier-sa-version) (`111`, `121` ou `131` pour une carte de série), puis téléverser une fois ce programme :

```cpp norun
#include <SteamiBoard.h>

void setup() {
  Serial.begin(115200);
  Steami.begin();
  SteamiConfig* config = Steami.config();
  if (config != nullptr) {
    config->setBoardRevision(131);  // code de VOTRE carte
    if (config->save()) {
      Serial.println("Code de révision enregistré");
    }
  } else {
    Serial.println("Pas de zone de configuration");
  }
}

void loop() {}
```

`Steami.config()` lit la zone au premier appel, même quand la release est forcée. Elle renvoie `nullptr` si le firmware DAPLink n'a pas de zone de configuration (le [mettre à jour](../../../preparer/mettre-a-jour-daplink.md#mise-à-jour-du-firmware)) ou si la zone est illisible. `save()` réécrit toute la zone avec les champs que la bibliothèque a lus : révision, nom de la carte, calibrations et compteur de démarrages. Au démarrage suivant, la première ligne affiche `(read from the board config, revision 131)`.

## Étapes suivantes

- [Explorer la carte](../index.md) : un programme minimal pour chaque fonction, avec sa classe puis avec le driver du composant.
- [Écran](../ecran/index.md) : dessiner sur l'écran rond, avec `SteamiDisplay`, `SteamiScreen` et ses widgets, ou avec le driver de l'écran.
- [Conventions de l'API](../../reference/conventions.md) : ce que les drivers ont en commun.
- Le [README de SteamiBoard](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/steami_board/README.md), dans le dépôt arduino-steami-lib, liste toutes les méthodes de `Steami` et des classes par fonction.

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/avance/carte.md) et [en blocs](../../../blocs/explorer/avance/carte.md).
