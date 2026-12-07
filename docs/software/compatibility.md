---
title: Compatibilité par composant
sidebar_position: 7
---

# Compatibilité par composant

Matrice détaillée du support de chaque composant de la carte STeaMi selon l'environnement de programmation maintenu, MicroPython ou Arduino. Les composants qui n'existent que sur certaines releases portent leur release entre parenthèses ; les autres sont communs aux trois releases, V1a, V1b et V1c (voir [Révisions](/docs/hardware/revisions)).

| Composant                                       | MicroPython | Arduino |
| ----------------------------------------------- | :---------: | :-----: |
| Accéléromètre (ISM330DL)                        |     ✅      |   ✅    |
| Magnétomètre (LIS2MDL)                          |     ✅      |   ✅    |
| Distance (VL53L1X)                              |     ✅      |   ✅    |
| Pression (WSEN-PADS, V1a et V1b)                |     ✅      |   ✅    |
| Humidité/Temp (WSEN-HIDS, V1a et V1b)           |     ✅      |   ✅    |
| Pression/Humidité/Temp (BME280, V1c)            |     ✅      |   ✅    |
| Lumière/Geste (APDS-9960, V1a et V1b)           |     ✅      |   ✅    |
| Microphone (IMP34DT05)                          |     ✅      |   ✅    |
| Écran OLED (SSD1327, V1a et V1b)                |     ✅      |   ✅    |
| Écran TFT couleur (GC9A01, V1c)                 |     ✅      |   ✅    |
| Boutons (MCP23009)                              |     ✅      |   ✅    |
| Jauge batterie (BQ27441)                        |     ✅      |   ✅    |
| Flash externe (DAPLink)                         |     ✅      |   ✅    |
| Config persistante                              |     ✅      |   ✅    |
| Détection de la release, même programme partout |     ✅      |   ✅    |
| GPIO de base                                    |     ✅      |   ✅    |
| I2C / SPI / UART                                |     ✅      |   ✅    |
| Bluetooth BLE                                   |     ✅      |   ✅    |

✅ Complet · 🔶 Partiel · ❌ Non supporté

CODAL et MakeCode ne sont plus suivis pour la STeaMi et n'apparaissent donc plus dans ce tableau. L'état du support CODAL, relevé avant cet arrêt, reste consultable dans la page historique [CODAL et MakeCode](./codal/).

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 est retiré.

## Composants de la V1c

Les deux composants propres à la V1c, le capteur BME280 et l'écran TFT rond GC9A01, sont gérés en MicroPython et en Arduino :

| Fonction                                      | MicroPython ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib))                                                                                                                                          | Arduino ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib))                                                                                                            |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pression, humidité et température (BME280)    | driver [bme280](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280), intégré au firmware                                                                                                                       | `SteamiBME280` (voir [Capteurs](./arduino/capteurs))                                                                                                                                      |
| Écran TFT couleur 240 × 240 (GC9A01)          | driver [gc9a01](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01) et `steami.Screen` ([steami_screen](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen)), intégrés au firmware | `SteamiGC9A01` (voir [Écran](./arduino/ecran))                                                                                                                                            |
| Détection de la release, classes par fonction | paquet [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) (`Temperature`, `Compass`…), intégré au firmware                                                                                           | `SteamiBoard` pour la détection et le dessin sur l'écran (SSD1327 ou GC9A01), classes par fonction (`SteamiTemperature`, `SteamiCompass`…) : voir [Reconnaître la carte](./arduino/carte) |

Avec les classes par fonction, un même programme tourne sans changement sur V1a, V1b et V1c : la bibliothèque reconnaît la release, puis choisit le bon capteur (BME280 ou WSEN-HIDS et WSEN-PADS) et le bon écran (GC9A01 ou SSD1327).

## Précisions

- **Microphone** : en MicroPython, `steami.Microphone`, le driver [im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05) et la calibration `mi` sont intégrés au firmware (voir [Microphone](./micropython/capteurs/microphone)). En Arduino, la classe `SteamiIMP34DT05` le gère (voir [Capteurs](./arduino/capteurs/microphone)).
- **Bluetooth** : il demande une pile radio, installée à part sur le second cœur du STM32WB55 (voir [Pile radio Bluetooth](./pile-radio)) ; sans elle, la radio ne démarre pas. Il passe par des bibliothèques extérieures au paquet STeaMi : le module `bluetooth` et `aioble`, intégrés au firmware, en MicroPython ; la bibliothèque STM32duinoBLE en Arduino. Les deux bibliothèques STeaMi fournissent les mêmes exemples (balise, chaud-froid, proximité par la force du signal…), sur les trois releases : voir Communication en [MicroPython](./micropython/communication#bluetooth-low-energy) et en [Arduino](./arduino/communication#bluetooth-low-energy).
- **Flash externe et config persistante** : elles passent par le firmware DAPLink du STM32F103, le même sur les trois releases ([DAPLink](https://github.com/steamicc/DAPLink), branche `release_letssteam`). Les anciens firmwares DAPLink n'ont pas de config zone : voir [Interface USB (DAPLink)](./daplink) pour la mise à jour.

## Voir aussi

- [MicroPython](./micropython/) : bibliothèque micropython-steami-lib, intégrée au firmware
- [Arduino](./arduino/) : bibliothèque STeaMi, même API que MicroPython
- [CODAL et MakeCode](./codal/) : page historique, environnements plus suivis
