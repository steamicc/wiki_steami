---
title: Drivers
sidebar_position: 13.5
description: L'état du support Arduino de la carte STeaMi, composant par composant et release par release.
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Drivers

La bibliothèque **STeaMi** du gestionnaire de bibliothèques ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)) réunit les drivers des composants de la carte et les classes par fonction, qui font tourner un même croquis sur les trois releases, V1a, V1b et V1c : `SteamiLed`, `SteamiButtons`, `SteamiPad`, `SteamiRadio`, `SteamiMicrophone`… Le buzzer et le port série s'utilisent avec les fonctions Arduino standard (`tone()` et `Serial`).

## État du support

### Sur toutes les releases

| Fonction                     | Composant | Comment                               | Exemples du driver |
| ---------------------------- | --------- | ------------------------------------- | :----------------: |
| LED RGB                      | (aucun)   | bibliothèque STeaMi (`SteamiLed`)     |         1          |
| LED Bluetooth                | (aucun)   | Arduino standard (`digitalWrite`)     |      (aucun)       |
| Boutons A, B et MENU         | (aucun)   | bibliothèque STeaMi (`SteamiButtons`) |         1          |
| Buzzer                       | (aucun)   | Arduino standard (`tone`)             |      (aucun)       |
| Port série USB               | DAPLink   | Arduino standard (`Serial`)           |      (aucun)       |
| Accéléromètre et gyroscope   | ISM330DL  | bibliothèque STeaMi                   |         3          |
| Magnétomètre                 | LIS2MDL   | bibliothèque STeaMi                   |         11         |
| Distance                     | VL53L1X   | bibliothèque STeaMi                   |         6          |
| D-PAD                        | MCP23009E | bibliothèque STeaMi                   |         5          |
| Pads P24, P25, P28 et P29    | MCP23009E | bibliothèque STeaMi (`SteamiPad`)     |         1          |
| Jauge de batterie            | BQ27441   | bibliothèque STeaMi                   |         5          |
| Bluetooth entre cartes       | STM32WB55 | bibliothèque STeaMi (`SteamiRadio`)   |         1          |
| Bluetooth : connexions, GATT | STM32WB55 | bibliothèque STM32duinoBLE            |         6          |
| Microphone                   | IMP34DT05 | bibliothèque STeaMi                   |         4          |
| Flash externe, configuration | DAPLink   | bibliothèque STeaMi                   |         9          |

### Selon la release

<ReleaseTabs>
<Release releases="v1a v1b">

| Fonction                              | Composant | Comment             | Exemples du driver |
| ------------------------------------- | --------- | ------------------- | :----------------: |
| Pression                              | WSEN-PADS | bibliothèque STeaMi |         10         |
| Humidité et température               | WSEN-HIDS | bibliothèque STeaMi |         9          |
| Lumière, couleur, proximité et gestes | APDS-9960 | bibliothèque STeaMi |         5          |
| Écran OLED 128 × 128                  | SSD1327   | bibliothèque STeaMi |         16         |

</Release>
<Release releases="v1c">

| Fonction                          | Composant | Comment             | Exemples du driver |
| --------------------------------- | --------- | ------------------- | :----------------: |
| Pression, humidité et température | BME280    | bibliothèque STeaMi |         5          |
| Écran TFT couleur 240 × 240       | GC9A01    | bibliothèque STeaMi |         10         |
| Lumière, couleur et gestes        | (aucun)   | absent de la V1c    |      (aucun)       |

</Release>
</ReleaseTabs>

Le détail de chaque composant par langage est dans la [matrice de compatibilité](../reference/compatibility.md).

## Voir aussi

- [L'accueil Arduino](./index.md) : par où commencer.
- La même page [en MicroPython](../micropython/drivers.md).
- [Conventions API des drivers](./conventions.md) : ce que les drivers ont en commun.
