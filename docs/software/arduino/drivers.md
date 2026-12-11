---
title: Pilotes bas niveau
sidebar_position: 13.5
description: Les drivers Arduino de la carte STeaMi, leurs classes, leurs exemples et les conventions qu'ils partagent.
---

# Pilotes bas niveau

La bibliothèque **STeaMi** du gestionnaire de bibliothèques ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib), voir [Installation](./installation.md)) réunit les drivers des composants de la carte et la couche `steami_board`, dont les classes par fonction font tourner un même croquis sur les trois releases, V1a, V1b et V1c. Un pilote bas niveau, ou driver, s'adresse directement à un composant précis ; les classes de `steami_board` choisissent au contraire le composant de la carte pour chaque fonction (voir [Un programme, toutes les cartes, tous les langages](../un-programme/index.md)). Ce tableau donne, pour chacun, sa classe, ses exemples et son code source.

## Drivers disponibles

| Driver                                                                                        | Classe                                                            | Composant                                                             | Exemples                                                    | Code source                                                                                     |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [ism330dl](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/ism330dl)             | `SteamiISM330DL`                                                  | Accéléromètre/Gyroscope                                               | [Voir les exemples](./exemples/ism330dl.md)                 | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/ism330dl/README.md)       |
| [lis2mdl](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/lis2mdl)               | `SteamiLIS2MDL`                                                   | Magnétomètre                                                          | [Voir les exemples](./exemples/lis2mdl.md)                  | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/lis2mdl/README.md)        |
| [vl53l1x](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/vl53l1x)               | `SteamiVL53L1X`                                                   | Distance ToF                                                          | [Voir les exemples](./exemples/vl53l1x.md)                  | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/vl53l1x/README.md)        |
| [wsen-pads](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/wsen-pads)           | `SteamiWsenPads`                                                  | Pression (V1a, V1b)                                                   | [Voir les exemples](./exemples/wsen-pads.md)                | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/wsen-pads/README.md)      |
| [wsen-hids](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/wsen-hids)           | `SteamiWsenHids`                                                  | Humidité/Température (V1a, V1b)                                       | [Voir les exemples](./exemples/wsen-hids.md)                | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/wsen-hids/README.md)      |
| [apds9960](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/apds9960)             | `SteamiAPDS9960`                                                  | Lumière, couleur, proximité et gestes (V1a, V1b)                      | [Voir les exemples](./exemples/apds9960.md)                 | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/apds9960/README.md)       |
| [ssd1327](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/ssd1327)               | `SteamiSSD1327`                                                   | Écran OLED 128 × 128 (V1a, V1b)                                       | [Voir les exemples](./exemples/ssd1327.md)                  | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/ssd1327/README.md)        |
| [mcp23009e](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/mcp23009e)           | `SteamiMCP23009E`                                                 | D-PAD et pads P24, P25, P28, P29                                      | [Voir les exemples](./exemples/mcp23009e.md)                | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/mcp23009e/README.md)      |
| [bq27441](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/bq27441)               | `SteamiBQ27441`                                                   | Jauge batterie                                                        | [Voir les exemples](./exemples/bq27441.md)                  | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/bq27441/README.md)        |
| [daplink_bridge](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/daplink_bridge) | `SteamiDaplinkBridge`                                             | Pont I2C du DAPLink (config zone, version du firmware)                | [Voir les exemples](./exemples/daplink-bridge.md)           | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/daplink_bridge/README.md) |
| [daplink_flash](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/daplink_flash)   | `SteamiDaplinkFlash`                                              | Fichier sur le disque USB (flash externe)                             | [Voir les exemples](./exemples/daplink-flash.md)            | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/daplink_flash/README.md)  |
| [steami_config](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/steami_config)   | `SteamiConfig`                                                    | Config persistante                                                    | [Voir les exemples](./exemples/steami-config/index.md)      | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/steami_config/README.md)  |
| [gc9a01](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/gc9a01)                 | `SteamiGC9A01`                                                    | Écran rond TFT 240 × 240 (V1c)                                        | [Voir les exemples](./exemples/gc9a01.md)                   | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/gc9a01/README.md)         |
| [bme280](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/bme280)                 | `SteamiBME280`                                                    | Pression/Humidité/Température (V1c)                                   | [Voir les exemples](./exemples/bme280.md)                   | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/bme280/README.md)         |
| [im34dt05](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/im34dt05)             | `SteamiIMP34DT05`                                                 | Microphone PDM                                                        | [Voir les exemples](./exemples/imp34dt05.md)                | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/im34dt05/README.md)       |
| [ble](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/ble)                       | (exemples seulement)                                              | Bluetooth : connexions, GATT, avec la bibliothèque STM32duinoBLE      | [Voir les exemples](./exemples/ble.md)                      | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/ble/README.md)            |
| [steami_board](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/steami_board)     | `SteamiDisplay`, `SteamiScreen`                                   | Écran, même croquis sur V1a, V1b et V1c                               | [Voir les exemples](./exemples/steami-board/ecran/index.md) | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/steami_board/README.md)   |
| [steami_board](https://github.com/steamicc/arduino-steami-lib/tree/main/lib/steami_board)     | `SteamiTemperature`, `SteamiLed`, `SteamiButtons`, `SteamiRadio`… | Carte : détection de la release, classes par fonction (V1a, V1b, V1c) | [Voir les exemples](./exemples/steami-board/index.md)       | [README](https://github.com/steamicc/arduino-steami-lib/blob/main/lib/steami_board/README.md)   |

La LED RGB, les boutons A, B et MENU, les pads et la radio Bluetooth entre cartes n'ont pas de driver de composant : ils passent par les classes `SteamiLed`, `SteamiButtons`, `SteamiPad` et `SteamiRadio` de `steami_board`. La LED Bluetooth, le buzzer et le port série USB s'utilisent avec les fonctions Arduino standard : `digitalWrite()`, `tone()` et `Serial`. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.

## Conventions API des drivers

Les drivers reprennent les [conventions de la bibliothèque MicroPython](../micropython/conventions.md), avec les noms usuels en C++. Elles ne sont pas encore appliquées partout : la page [Conventions de l'API](./conventions.md) indique les drivers qui suivent chacune.

- **Nom** : une classe `Steami<Composant>`, déclarée dans l'en-tête du même nom, par exemple `SteamiWsenHids` dans `<SteamiWsenHids.h>`.
- **Construction** : `SteamiWsenHids sensor(Steami.wire());`, avec le bus I²C interne de la carte, puis l'adresse, optionnelle.
- **Initialisation** : `begin()` renvoie `false` si le composant ne répond pas.
- **Méthodes** : `deviceId()`, `powerOn()`, `powerOff()`, `dataReady()`, `read()`.
- **Mesure continue ou ponctuelle** : `setContinuous()`, `triggerOneShot()` et `readOneShot()` sur les capteurs d'environnement et le magnétomètre.
- **Calibration** : `setTemperatureOffset()` et `calibrateTemperature()` (deux points).

[**Voir les conventions détaillées →**](./conventions.md)

## Voir aussi

- [L'accueil Arduino](./index.md) : par où commencer.
- La même page [en MicroPython](../micropython/drivers.md).
- La [matrice de compatibilité](../reference/compatibility.md) : chaque composant dans chaque langage.
