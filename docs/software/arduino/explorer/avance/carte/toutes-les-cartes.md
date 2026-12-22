---
title: Un programme pour toutes les cartes
sidebar_position: 2
description: 'Le même programme sur V1a, V1b et V1c.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets dbfs -->

# Un programme pour toutes les cartes

Dix-sept classes lisent ou pilotent une fonction de la carte sans qu'il faille choisir le capteur : `SteamiTemperature`, `SteamiHumidity`, `SteamiPressure`, `SteamiDistance`, `SteamiProximity`, `SteamiBattery`, `SteamiAccelerometer`, `SteamiGyroscope`, `SteamiMagnetometer`, `SteamiCompass`, `SteamiLight`, `SteamiColor`, `SteamiGesture`, `SteamiButtons`, `SteamiPad`, `SteamiUsbFile` et `SteamiMicrophone`. Chacune prend le composant qui sert cette fonction sur la release de la carte, et partage le pilote que `Steami` a déjà créé. `SteamiDisplay` fait de même pour l'écran : elle dessine sur le SSD1327 d'une V1a ou d'une V1b, ou sur le GC9A01 d'une V1c ; `SteamiScreen`, qui en hérite, y place titres, valeurs et widgets (voir [Écran](/docs/software/arduino/explorer/ecran)). Ce programme affiche chaque seconde la température, la pression, l'altitude et la distance, sur une V1a, une V1b ou une V1c :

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

Les autres classes s'utilisent de la même façon. Chaque page d'[Explorer la carte](/docs/software/arduino/explorer), et la page [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons) pour les boutons et les pads, présente d'abord le programme de sa classe : [mouvement](/docs/software/arduino/explorer/mouvement), [boussole](/docs/software/arduino/explorer/mouvement/boussole), [distance et proximité](/docs/software/arduino/explorer/distance), [boutons](/docs/software/arduino/explorer/led-boutons/boutons), [pads](/docs/software/arduino/explorer/led-boutons/pads), [batterie](/docs/software/arduino/explorer/batterie), [température, humidité, pression](/docs/software/arduino/explorer/environnement), [lumière, couleur et gestes](/docs/software/arduino/explorer/lumiere), [microphone](/docs/software/arduino/explorer/son/microphone) ; la page [Écran](/docs/software/arduino/explorer/ecran) fait de même pour l'écran, et la page [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb) pour le fichier du disque USB. La LED RGB a aussi sa classe, `SteamiLed`, sans `begin()` : la LED est sur trois broches du microcontrôleur, et il n'y a pas de composant à chercher (voir [LEDs](/docs/software/arduino/explorer/led-boutons/leds)).

Chaque classe a aussi un exemple prêt à téléverser, dans **Fichier → Exemples → STeaMi → STEAMI_BOARD** : **Temperature**, **Humidity**, **Pressure**, **Distance**, **Proximity**, **Battery**, **Accelerometer**, **Gyroscope**, **Magnetometer**, **Compass**, **Light**, **Color**, **Gesture**, **Buttons**, **Pads**, **UsbFile**, **Microphone** et **Led**.

## La forme commune

Les dix-sept classes ont les mêmes méthodes :

| Méthode         | Rôle                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`       | cherche le composant de la fonction et le démarre ; renvoie `false`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien, sauf pour le microphone : son `begin()` redémarre le pilote partagé s'il a été arrêté (voir [Microphone](/docs/software/arduino/explorer/son/microphone#la-mémoire-et-larrêt)).                                                                                    |
| `isAvailable()` | `true` si `begin()` a réussi                                                                                                                                                                                                                                                                                                                                                                                     |
| `status()`      | l'état de la fonction : `SteamiStatus::NOT_STARTED` avant `begin()` (et, pour le microphone, après `end()`), puis `OK`, `NOT_RESPONDING`, ou `NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c). Le type `SteamiStatus` a d'autres valeurs (`UNKNOWN_BOARD`, `NO_MEMORY`), mais les dix-sept classes ne les renvoient jamais, même quand la release est inconnue. |
| `error()`       | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"` ou `"not on this board"` ; `""` (texte vide) quand tout va bien                                                                                                                                                                                                                                                                   |
| `chip()`        | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                                                                                                                                                                |

Une classe se déclare en variable globale : sa déclaration ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

## Quel composant pour quelle fonction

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

Plusieurs classes partagent un composant : `SteamiAccelerometer` et `SteamiGyroscope` utilisent le même ISM330DL, `SteamiMagnetometer` et `SteamiCompass` le même LIS2MDL, `SteamiDistance` et `SteamiProximity` le même VL53L1X, `SteamiButtons` et `SteamiPad` le même MCP23009E, `SteamiLight`, `SteamiColor` et `SteamiGesture` le même APDS-9960. Le pilote de ce composant n'est créé qu'une fois.

## Quand une fonction manque

Si le composant ne répond pas, ou si la release n'a pas la fonction, `begin()` renvoie `false`, un message s'affiche (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)), et les lectures renvoient une valeur qui signale l'absence de mesure :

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

Une fonction qui a échoué n'est pas réessayée avant un redémarrage de la carte : ses lectures renvoient aussitôt leur valeur d'absence, sans nouveau message. Seul le microphone fait exception : `end()` remet l'objet à son état de départ, et sa lecture suivante essaie de nouveau (voir [Microphone](/docs/software/arduino/explorer/son/microphone#la-mémoire-et-larrêt)). Après avoir branché une batterie, par exemple, appuyer sur le bouton Reset. Si `begin()` a renvoyé `false` sans message visible, ouvrir le moniteur série puis appuyer sur Reset pour lire le message (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)).

Le détail de chaque classe (décalage de `setOffset()`, altitude avec la pression du jour, point de rosée, proximité, ±8 g, `isShaken()`, orientation et chute, nombres bruts de la lumière et de la couleur, gestes, `E20` sur une V1c, cap et calibration de la boussole, anti-rebond des boutons) est donné dans sa page d'[Explorer la carte](/docs/software/arduino/explorer), ou dans [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons) pour les boutons : [mouvement](/docs/software/arduino/explorer/mouvement), [boussole](/docs/software/arduino/explorer/mouvement/boussole), [distance](/docs/software/arduino/explorer/distance), [boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons), [batterie](/docs/software/arduino/explorer/batterie), [température, humidité, pression](/docs/software/arduino/explorer/environnement), [lumière, couleur et gestes](/docs/software/arduino/explorer/lumiere), [microphone](/docs/software/arduino/explorer/son/microphone), et celui de l'écran sur la page [Écran](/docs/software/arduino/explorer/ecran).

## Aller plus loin : les pilotes partagés {#aller-plus-loin--les-drivers-partagés}

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le pilote partagé du composant. `Steami.isV1c()` et `Steami.isV1ab()` testent la release. `Steami.claim()` prépare le pilote d'un composant à la première demande et indique s'il répond : `SteamiStatus::OK` ou `SteamiStatus::NOT_RESPONDING`. Le pilote s'obtient par son accesseur, qui fait lui-même ce `claim()` :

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

Le microphone IMP34DT05 n'est pas sur le bus I²C : `Steami.claim()` ne le sert pas. Son pilote partagé s'obtient avec `steamiImp34dt05()`, de `<SteamiMicrophone.h>`, qui le démarre et renvoie `nullptr` s'il n'envoie aucun son (voir [Microphone : avec le pilote du composant](/docs/software/arduino/explorer/son/microphone/pilote)).

Ce programme fait à la main ce que fait `SteamiTemperature` : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```cpp file=.external/arduino-steami-sample/examples/carte/drivers-partages/drivers-partages.ino

```

<EssayerExemple id="carte/drivers-partages" source="sample" />

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température : l'exemple BoardInfo indique alors quel composant ne répond pas.

`Steami.has()` indique si la carte possède un composant pour une fonction : `TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur renvoie `nullptr`, un pointeur vide, si le composant ne répond pas ; ce résultat est gardé jusqu'au redémarrage. Il faut le tester avant d'utiliser `->`, sinon le programme plante : `SteamiBME280* capteur = Steami.bme280(); if (capteur != nullptr) { … }`. Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. Les écrans ne sont pas partagés par `Steami` : ils se pilotent avec leur pilote, `SteamiSSD1327` ou `SteamiGC9A01` (voir [Pilotes SSD1327 et GC9A01](/docs/software/arduino/explorer/ecran/pilotes)).

Les classes par fonction utilisent ces mêmes pilotes. Au démarrage d'une classe de température, d'humidité, de pression, du mouvement, du magnétomètre, de la boussole ou du microphone, si la zone de configuration contient une calibration pour son composant (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)), elle est appliquée au pilote partagé. Ce pilote renvoie alors des mesures calibrées, et une calibration que le programme avait faite plus tôt sur ce pilote, comme un `calibrateTemperature()`, est remplacée. Pour le magnétomètre, seuls le cap (`headingFlatOnly()`) et `calibratedField()` profitent de la calibration : `magneticFieldUt()` et `magnitudeUt()` de `Steami.lis2mdl()` restent non corrigés, et `SteamiMagnetometer` donne le champ calibré en µT. De même, une fois la classe `SteamiAccelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.
