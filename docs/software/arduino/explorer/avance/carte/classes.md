---
title: Toutes les classes
sidebar_position: 2.5
description: 'Les dix-sept classes par fonction : leurs méthodes communes, le composant utilisé sur chaque carte et la valeur renvoyée quand il manque.'
---

<!-- cspell:ignore dbfs -->

# Toutes les classes

Dix-sept classes lisent ou pilotent une fonction de la carte sans que le programme choisisse le composant : `SteamiTemperature`, `SteamiHumidity`, `SteamiPressure`, `SteamiDistance`, `SteamiProximity`, `SteamiBattery`, `SteamiAccelerometer`, `SteamiGyroscope`, `SteamiMagnetometer`, `SteamiCompass`, `SteamiLight`, `SteamiColor`, `SteamiGesture`, `SteamiButtons`, `SteamiPad`, `SteamiUsbFile` et `SteamiMicrophone`. Pour s'en servir, commencer par [Un programme pour toutes les cartes](./toutes-les-cartes.md).

`SteamiLed` pilote la LED RGB sans `begin()` : la LED est sur trois broches du microcontrôleur, il n'y a pas de composant à chercher. `SteamiDisplay`, et `SteamiScreen` qui en hérite, choisissent de même l'écran de la carte (voir [Écran](/docs/software/arduino/explorer/ecran)).

## La forme commune

![La méthode begin cherche le composant de la fonction et le démarre. S’il répond, read donne la mesure, par exemple 23,1 °C. S’il manque ou ne répond pas, un message s’affiche, le programme continue et read donne une valeur neutre, par exemple nan, qui signale l’absence de mesure.](/img/diagrams/pratique-classes-carte.svg)

Les dix-sept classes ont les mêmes méthodes :

| Méthode         | Rôle                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`       | cherche le composant de la fonction et le démarre ; renvoie `false`, avec un message, s'il ne répond pas. Les appels suivants ne refont rien, sauf pour le microphone : son `begin()` redémarre le pilote partagé s'il a été arrêté (voir [Microphone](/docs/software/arduino/explorer/son/microphone#la-mémoire-et-larrêt)).                                                                                    |
| `isAvailable()` | `true` si `begin()` a réussi                                                                                                                                                                                                                                                                                                                                                                                     |
| `status()`      | l'état de la fonction : `SteamiStatus::NOT_STARTED` avant `begin()` (et, pour le microphone, après `end()`), puis `OK`, `NOT_RESPONDING`, ou `NOT_ON_THIS_BOARD` quand la release n'a pas la fonction (lumière, couleur et gestes sur une V1c). Le type `SteamiStatus` a d'autres valeurs (`UNKNOWN_BOARD`, `NO_MEMORY`), mais les dix-sept classes ne les renvoient jamais, même quand la release est inconnue. |
| `error()`       | un court texte en anglais qui explique l'état : `"not started"`, `"no answer"` ou `"not on this board"` ; `""` (texte vide) quand tout va bien                                                                                                                                                                                                                                                                   |
| `chip()`        | le composant utilisé : `"BME280"`, `"WSEN-HIDS"`… ; `""` si aucun                                                                                                                                                                                                                                                                                                                                                |

Une classe se déclare en variable globale : sa déclaration ne touche pas au matériel. Une lecture faite avant `begin()` appelle `begin()`.

Chaque classe a aussi un exemple prêt à téléverser, dans **Fichier → Exemples → STeaMi → STEAMI_BOARD** : **Temperature**, **Humidity**, **Pressure**, **Distance**, **Proximity**, **Battery**, **Accelerometer**, **Gyroscope**, **Magnetometer**, **Compass**, **Light**, **Color**, **Gesture**, **Buttons**, **Pads**, **UsbFile**, **Microphone** et **Led**.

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

Le détail de chaque classe est dans sa page d'[Explorer la carte](/docs/software/arduino/explorer).
