---
title: Compatibilité par composant
sidebar_position: 1
---

# Compatibilité par composant

Matrice détaillée du support de chaque composant et de chaque fonction de la carte STeaMi selon l'environnement de programmation maintenu : les blocs Vittascience, MicroPython ou Arduino. Les composants qui n'existent que sur certaines releases portent leur release entre parenthèses ; les autres sont communs aux trois releases, V1a, V1b et V1c (voir [Révisions](/docs/hardware/revisions)).

[![Les blocs couvrent l'usage courant de chaque fonction et passent, comme MicroPython, par la couche steami, qui reconnaît la carte et choisit le composant. Arduino passe par la bibliothèque STeaMi, qui fait la même chose. MicroPython et Arduino donnent accès à toutes les fonctions et à tous les réglages. Sans bloc : le bus I2C, le bus SPI, les modules Jacdac et les autres services Bluetooth.](/img/diagrams/reference-trois-langages.svg)](pathname:///img/diagrams/reference-trois-langages.svg)

| Composant ou fonction                           | Blocs | MicroPython | Arduino |
| ----------------------------------------------- | :---: | :---------: | :-----: |
| Accéléromètre (ISM330DL)                        |  ✅   |     ✅      |   ✅    |
| Magnétomètre (LIS2MDL)                          |  ✅   |     ✅      |   ✅    |
| Distance (VL53L1X)                              |  ✅   |     ✅      |   ✅    |
| Pression (WSEN-PADS, V1a et V1b)                |  ✅   |     ✅      |   ✅    |
| Humidité/Temp (WSEN-HIDS, V1a et V1b)           |  ✅   |     ✅      |   ✅    |
| Pression/Humidité/Temp (BME280, V1c)            |  ✅   |     ✅      |   ✅    |
| Lumière/Geste (APDS-9960, V1a et V1b)           |  ✅   |     ✅      |   ✅    |
| Microphone (IMP34DT05)                          |  ✅   |     ✅      |   ✅    |
| Écran OLED (SSD1327, V1a et V1b)                |  ✅   |     ✅      |   ✅    |
| Écran TFT couleur (GC9A01, V1c)                 |  ✅   |     ✅      |   ✅    |
| Boutons A, B, MENU et D-PAD (MCP23009)          |  ✅   |     ✅      |   ✅    |
| LED RGB                                         |  ✅   |     ✅      |   ✅    |
| Buzzer                                          |  ✅   |     ✅      |   ✅    |
| Pads P24, P25, P28 et P29 (MCP23009)            |  ✅   |     ✅      |   ✅    |
| Jauge batterie (BQ27441)                        |  ✅   |     ✅      |   ✅    |
| Fichier du disque USB (flash externe, DAPLink)  |  ✅   |     ✅      |   ✅    |
| Config persistante                              |  ✅   |     ✅      |   ✅    |
| Détection de la release, même programme partout |  ✅   |     ✅      |   ✅    |
| Broches du connecteur edge (GPIO, ADC, PWM)     |  ✅   |     ✅      |   ✅    |
| Servomoteur (connecteur edge)                   |  ✅   |     ✅      |   ✅    |
| Console série (câble USB)                       |  ✅   |     ✅      |   ✅    |
| I2C / SPI / UART Jacdac                         |  ❌   |     ✅      |   ✅    |
| Bluetooth entre cartes (annonces Radio)         |  ✅   |     ✅      |   ✅    |
| Bluetooth : thermomètre (service standard)      |  ✅   |     ✅      |   ✅    |
| Bluetooth : liaison texte avec un téléphone     |  ✅   |     ✅      |   ✅    |
| Bluetooth : autres services GATT, connexions    |  ❌   |     ✅      |   ✅    |

✅ Complet · ❌ Non supporté

Les blocs passent par la couche `steami` de MicroPython, qui choisit le composant de la carte : ils couvrent l'usage courant de chaque fonction, et les pilotes des composants n'ont pas de bloc (voir [Blocs : un programme pour toutes les cartes](../blocs/explorer/avance/carte/index.md)). Ce que les blocs ne font pas :

- **Bluetooth** : les blocs couvrent les [messages radio par groupe](../blocs/explorer/radio/messages-radio.md), les [annonces entre cartes](../blocs/explorer/radio/annonces-radio.md), le [thermomètre Bluetooth](../blocs/explorer/radio/telephone.md#thermometre-bluetooth) et la [liaison texte avec un téléphone](../blocs/explorer/radio/telephone.md#liaison-avec-un-telephone). Ils ne créent pas d'autre service GATT et ne se connectent pas à un autre appareil : ces usages passent par MicroPython ou Arduino.
- **I2C, SPI, Jacdac** : aucun bloc (voir [Broches et bus](../blocs/explorer/broches/index.md)).

La config persistante se lit et s'écrit avec les blocs de la zone de configuration : nom de la carte et étalonnages enregistrés (voir [La zone de configuration](../blocs/explorer/fichiers/configuration.md)).

CODAL et MakeCode ne sont plus suivis pour la STeaMi et n'apparaissent donc plus dans ce tableau. L'état du support CODAL, relevé avant cet arrêt, reste consultable dans la page historique [CODAL et MakeCode](./codal.md).

La V1c n'a pas de capteur de lumière, de couleur ni de gestes : l'APDS-9960 est retiré.

## Composants de la V1c

Les deux composants propres à la V1c, le capteur BME280 et l'écran TFT rond GC9A01, sont gérés en MicroPython et en Arduino. Les blocs les utilisent par la couche `steami` de MicroPython :

| Fonction                                      | MicroPython ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib))                                                                                                                                          | Arduino ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib))                                                                                                                                                                           |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pression, humidité et température (BME280)    | driver [bme280](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/bme280), intégré au firmware                                                                                                                       | `SteamiBME280` (voir [Explorer la carte](../arduino/explorer/index.md))                                                                                                                                                                                  |
| Écran TFT couleur 240 × 240 (GC9A01)          | driver [gc9a01](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01) et `steami.Screen` ([steami_screen](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen)), intégrés au firmware | `SteamiGC9A01` (voir [Écran](../arduino/explorer/ecran/index.md))                                                                                                                                                                                        |
| Détection de la release, classes par fonction | paquet [steami](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) (`Temperature`, `Compass`…), intégré au firmware                                                                                           | `SteamiBoard` pour la détection, `SteamiDisplay` et `SteamiScreen` pour le dessin sur l'écran (SSD1327 ou GC9A01), classes par fonction (`SteamiTemperature`, `SteamiCompass`…) : voir [Reconnaître la carte](../arduino/explorer/avance/carte/index.md) |

Avec les classes par fonction, un même programme tourne sans changement sur V1a, V1b et V1c : la bibliothèque reconnaît la release, puis choisit le bon capteur (BME280 ou WSEN-HIDS et WSEN-PADS) et le bon écran (GC9A01 ou SSD1327).

## Précisions

- **Microphone** : en MicroPython, `steami.Microphone`, le driver [im34dt05](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/im34dt05) et la calibration `mi` sont intégrés au firmware (voir [Microphone](../micropython/explorer/son/microphone/index.md)). En Arduino, la classe par fonction `SteamiMicrophone` et le driver `SteamiIMP34DT05` le gèrent (voir [Capteurs](../arduino/explorer/son/microphone/index.md)).
- **Bluetooth** : il demande une pile radio, installée à part sur le second cœur du STM32WB55 (voir [Pile radio Bluetooth](../preparer/pile-radio/index.md)) ; sans elle, la radio ne démarre pas. Pour échanger des messages ou des annonces entre cartes, sans connexion, les deux bibliothèques STeaMi ont la même classe : `steami.Radio` en MicroPython, celle des blocs Radio, et `SteamiRadio` en Arduino ; les cartes des trois environnements s'entendent (voir [Radio et Bluetooth](../arduino/explorer/radio/index.md)). Les connexions et les services GATT passent par des bibliothèques extérieures au paquet STeaMi : le module `bluetooth` et `aioble`, intégrés au firmware, en MicroPython ; la bibliothèque STM32duinoBLE en Arduino. Les deux langages fournissent les mêmes exemples (balise, chaud-froid, proximité par la force du signal…), sur les trois releases : voir Radio et Bluetooth en [MicroPython](../micropython/explorer/radio/index.md) et en [Arduino](../arduino/explorer/radio/index.md).
- **Servomoteur** : en blocs, le bloc **[Servomoteur] contrôler l'angle à** de la catégorie Actionneurs, sur P7, P10 ou P11 (voir [Premiers montages](../blocs/apprendre/montages/servomoteur.md)) ; en MicroPython, `machine.PWM` à 50 Hz sur une broche PWM, ou le module `servo.py` du sample sur n'importe quelle broche (voir [Broches du connecteur edge](../micropython/explorer/broches/connecteur/index.md) et [Premiers montages](../micropython/apprendre/montages/servomoteur.md)) ; en Arduino, la bibliothèque `Servo` du cœur STM32duino (voir [Broches du connecteur edge](../arduino/explorer/broches/connecteur/index.md)).
- **Fichier du disque USB et config persistante** : elles passent par le firmware DAPLink du STM32F103, le même sur les trois releases ([DAPLink](https://github.com/steamicc/DAPLink), branche `release_letssteam`). Les anciens firmwares DAPLink n'ont pas de config zone : voir [Interface USB (DAPLink)](./daplink/index.md) pour la mise à jour.

## Voir aussi

- [Blocs](../blocs/index.md) : programmer la carte avec les blocs Vittascience, qui passent par la couche `steami` de MicroPython
- [MicroPython](../micropython/index.md) : bibliothèque micropython-steami-lib, intégrée au firmware
- [Arduino](../arduino/index.md) : bibliothèque STeaMi, même API que MicroPython
- [CODAL et MakeCode](./codal.md) : page historique, environnements plus suivis
