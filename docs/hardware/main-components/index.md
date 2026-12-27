---
sidebar_position: 3
title: 'Composants principaux'
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

# Composants principaux

Les composants actifs de la carte STeaMi, regroupés par fonction. Chaque composant dispose d'une page détaillée avec spécifications complètes, pinout, liens datasheets et drivers.

Pour la BOM complète (incluant passifs, connecteurs, etc.), voir la section [BOM](../components/index.md).

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={1000} height={780} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

<DiagrammeCliquable consigne="" src="/img/diagrams/carte-v1c-face-arriere.svg" width={1000} height={720} alt="Face arrière de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, connecteur de bord, connecteur de batterie J1, capteurs ISM330DLC et LIS2MDL, buzzer, bouton Reset, connecteurs Qwiic J3 et J4." />

## Microcontrôleurs

| Composant                       | Description                                                          | Page détaillée             |
| ------------------------------- | -------------------------------------------------------------------- | -------------------------- |
| [STM32WB55RG](./stm32wb55.md)   | MCU applicatif, Cortex-M4 @ 64 MHz, 1 Mo Flash, 256 Ko SRAM, BLE 5.2 | [Détail →](./stm32wb55.md) |
| [STM32F103CBT6](./stm32f103.md) | MCU interface, Cortex-M3 @ 72 MHz, 128 Ko Flash, DAPLink             | [Détail →](./stm32f103.md) |

## Capteurs

Capteurs internes sur le bus I2C1 ; les capteurs d'environnement et de lumière dépendent de la release. [Détail de chaque capteur →](./sensors/index.md)

| Composant                     | Fonction                                               | Fabricant          |
| ----------------------------- | ------------------------------------------------------ | ------------------ |
| ISM330DLCTR                   | Accéléromètre/gyroscope 6 axes + température           | STMicroelectronics |
| VL53L1CXV0FY/1                | Distance Time-of-Flight, portée 4 m                    | STMicroelectronics |
| LIS2MDLTR                     | Magnétomètre 3 axes                                    | STMicroelectronics |
| WSEN-PADS                     | Pression absolu 26-126 kPa, 24 bits (V1a, V1b)         | Wurth Elektronik   |
| WSEN-HIDS                     | Humidité + température (V1a, V1b)                      | Wurth Elektronik   |
| APDS-9960                     | Lumière ambiante, couleur, geste, proximité (V1a, V1b) | Broadcom           |
| [BME280](./sensors/bme280.md) | Pression, humidité, température (V1c)                  | Bosch Sensortec    |
| IMP34DT05                     | Microphone MEMS PDM omnidirectionnel                   | STMicroelectronics |

## Interface utilisateur

| Composant                                                | Fonction                                                                   | Page détaillée                 |
| -------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------ |
| WEO128128BWPP3N00001 (V1a, V1b) ; WF0128BTYAA4DNN0 (V1c) | [Écran](./display.md) rond, OLED 128x128 blanc ou TFT 240x240 couleur, SPI | [Détail →](./display.md)       |
| Wurth 150505M173300 + LEDs status                        | [LEDs](./leds.md) RGB utilisateur + indicateurs système                    | [Détail →](./leds.md)          |
| ALPS SKRHABE010 + C&K PTS647SM38SMTR2LFS                 | [Boutons et buzzer](./buttons-audio.md), 7 boutons + buzzer                | [Détail →](./buttons-audio.md) |

## Alimentation

[Détail complet de la chaîne d'alimentation →](./power/index.md)

| Composant       | Fonction                                 | Fabricant          |
| --------------- | ---------------------------------------- | ------------------ |
| BQ24075RGT      | Chargeur batterie Li-Ion 1.5A, PowerPath | Texas Instruments  |
| BQ27441DRZR-G1A | Jauge de batterie Li-Ion, I2C            | Texas Instruments  |
| TPS63000DRCT    | Convertisseur buck-boost 3.3V @ 1.2A     | Texas Instruments  |
| LMR62421XMF     | Boost 14.5V pour l'écran OLED (V1a, V1b) | Texas Instruments  |
| LD3985M33R      | LDO 3.3V 150 mA                          | STMicroelectronics |

## Autres

| Composant                            | Fonction                                        | Page détaillée                                        |
| ------------------------------------ | ----------------------------------------------- | ----------------------------------------------------- |
| [W25Q64JVZPIM](./w25q64.md)          | Flash NOR 64 Mbit, SPI/QSPI                     | [Détail →](./w25q64.md)                               |
| MCP23009-E/MG                        | Expandeur GPIO 8 bits, I2C                      | Inclus dans [Boutons et buzzer →](./buttons-audio.md) |
| [Connecteurs](./connectors/index.md) | Edge, STEMMA/Qwiic, Jacdac, SWD, pads crocodile | [Détail →](./connectors/index.md)                     |

## Voir aussi

- [BOM complète](../components/index.md) : tous les composants incluant passifs, connecteurs, mécaniques
- [Architecture et caractéristiques](../index.md) : description résumée de chaque sous-système
- [Conception](../../design/index.md) : justification des choix de composants
