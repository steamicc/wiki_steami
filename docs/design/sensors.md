---
sidebar_position: 6
title: 'Capteurs'
---

import ReleaseTabs, { Release, ReleaseSelector, ReleaseValue } from '@site/src/components/ReleaseTabs';

# Capteurs

Les exigences sont communes aux trois releases de la carte. Quand l'implémentation diffère, la colonne « Implémentation » affiche la release choisie ci-dessous ; les écarts sont détaillés dans [Révisions](../hardware/revisions.md#écarts-aux-exigences).

<ReleaseSelector />

## Exigences : capteurs internes

| ID     | Nom                                  | Description                                                                            | Implémentation                                                                                                                                                                                                                                                                                                                                           |
| ------ | ------------------------------------ | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FCT-40 | Magnetometer (LIS2MDL)               | Le système doit intégrer un magnétomètre (LIS2MDL).                                    | LIS2MDLTR (I2C, INT_MAG → PD1)                                                                                                                                                                                                                                                                                                                           |
| FCT-41 | Distance (VL53L1X)                   | Le système doit intégrer un capteur de distance (VL53L1X).                             | VL53L1CXV0FY/1 (I2C, INT_DIST → PB12)                                                                                                                                                                                                                                                                                                                    |
| FCT-42 | PDM MEMS Microphone                  | Le système doit intégrer un microphone MEMS PDM (MP34DT01 / IMP34DT05).                | IMP34DT05 (PDM, PA10/PA3)                                                                                                                                                                                                                                                                                                                                |
| FCT-43 | Light, Color, Gesture (APDS9960)     | Le système doit intégrer un capteur de lumière, couleur et geste (APDS9960).           | <ReleaseValue><Release releases="v1a">APDS-9960 (U15, I2C) : listé monté, sans marque de non-montage, dans la nomenclature A ; présent aux schémas A et A1 et au dessin d'assemblage A</Release><Release releases="v1b">APDS-9960 (I2C)</Release><Release releases="v1c">**Écart** : aucun capteur de lumière, couleur ou geste</Release></ReleaseValue> |
| FCT-44 | Barometer (LPS22HH)                  | Le système doit intégrer un baromètre (LPS22HH / WSEN-PADS).                           | <ReleaseValue><Release releases="v1a">WSEN-PADS 2511020213301 (U12, I2C) : listé monté dans la nomenclature A, qui liste aussi le BME280 (U14) et le BNO055 (U16) sans marque de non-montage</Release><Release releases="v1b">WSEN-PADS 2511020213301 (I2C)</Release><Release releases="v1c">**Écart** : BME280 (I2C, 0x76)</Release></ReleaseValue>     |
| FCT-45 | Humidity and temperature             | Le système doit intégrer un capteur d'humidité et de température.                      | <ReleaseValue><Release releases="v1a">WSEN-HIDS 2525020210001 (U13, I2C, face arrière) : listé monté dans la nomenclature A ; présent aux schémas A et A1</Release><Release releases="v1b">WSEN-HIDS 2525020210001 (I2C)</Release><Release releases="v1c">**Écart** : BME280 (I2C, 0x76)</Release></ReleaseValue>                                        |
| FCT-46 | Humidity and temperature - Isolation | Le capteur de température doit être thermiquement éloigné de tout composant chauffant. | Placement PCB isolé                                                                                                                                                                                                                                                                                                                                      |
| FCT-47 | Accel/Gyro (LSM6DS33)                | Le système doit intégrer un accéléromètre/gyroscope (LSM6DS33 / ISM330DLC).            | ISM330DLCTR (I2C, INT_ACC → PC13)                                                                                                                                                                                                                                                                                                                        |
| FCT-48 | IMU alignment                        | L'orientation des deux capteurs de l'IMU doit être alignée.                            | Alignement ISM330DLC + LIS2MDL sur PCB                                                                                                                                                                                                                                                                                                                   |

## Exigences : capteurs et connecteurs externes

| ID        | Nom                                 | Description                                                                                                                                                                                                                                                                                     | Implémentation                                                                                                                                                                                                      |
| --------- | ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FCT-49    | GPIO - Micro:bit edge connector     | Le système doit fournir un connecteur externe similaire au connecteur edge du micro:bit.                                                                                                                                                                                                        | Connecteur edge P0-P20                                                                                                                                                                                              |
| FCT-50    | GPIO - Alligator-clip friendly pins | Le système doit fournir, autour de l'écran, des broches d'entrée/sortie adaptées aux pinces crocodile, sur le modèle de celles de l'[Adafruit Circuit Playground Express](https://learn.adafruit.com/adafruit-circuit-playground-express). La fonction de chaque broche sera définie plus tard. | Pads P0, P1, P2, P24, P25, P28, P29, 3V3, GND                                                                                                                                                                       |
| FCT-50bis | GPIO                                | Les broches du MCU non utilisées doivent être routées vers des pads du PCB.                                                                                                                                                                                                                     | Pads PCB + MCP23009                                                                                                                                                                                                 |
| FCT-51    | UART                                | Le système doit intégrer des pads sur le PCB pour les signaux UART.                                                                                                                                                                                                                             | SERIAL_TX (PB11), SERIAL_RX (PB10)                                                                                                                                                                                  |
| FCT-52    | I2C - Qwiic/STEMMA QT               | Le système doit intégrer un connecteur Qwiic/STEMMA QT pour les signaux I2C. Le second bus I2C est réservé aux capteurs externes.                                                                                                                                                               | <ReleaseValue><Release releases="v1a v1b">**Écart** : 2x JST PH 4 broches, pas 2 mm, sur I2C3 (PC0/PC1)</Release><Release releases="v1c">2x JST SH 4 broches, pas 1 mm, sur I2C3 (PC0/PC1)</Release></ReleaseValue> |
| FCT-53    | SPI                                 | Le système doit intégrer des pads sur le PCB pour les signaux SPI.                                                                                                                                                                                                                              | SPI2 sur edge connector (PB13/PB14/PB15)                                                                                                                                                                            |
| FCT-54    | RTC                                 | Le système doit intégrer une horloge temps réel (RTC).                                                                                                                                                                                                                                          | RTC intégré au STM32WB55 (quartz 32 KHz)                                                                                                                                                                            |

## Choix de conception

### Capteurs internes (FP12)

La carte intègre des capteurs embarqués couvrant distance, mouvement et environnement, ainsi que la lumière sur la V1a et la V1b. Les capteurs I2C sont regroupés sur un bus interne commun ; certains disposent de lignes d'interruption individuelles (VL53L1X, ISM330DLC, LIS2MDL).

[![Sur la face avant de la STeaMi V1c : le BME280, qui mesure la température, l'humidité et la pression, en haut à droite de l'écran, le capteur de distance VL53L1X juste au-dessous et le microphone IMP34DT05 en bas à droite de l'écran. Sur la face arrière, au centre : le capteur de mouvement ISM330DLC et la boussole LIS2MDL.](/img/diagrams/conception-capteurs.svg)](pathname:///img/diagrams/conception-capteurs.svg)

Les capteurs de distance et de mouvement sont les mêmes sur les trois releases. Les capteurs d'environnement et de lumière diffèrent (voir [Capteurs d'environnement](#capteurs-denvironnement)).

#### Capteur de distance VL53L1X

- **Composant** : STMicroelectronics VL53L1CXV0FY/1
- **Type** : Time-of-Flight (ToF)
- **Portée** : jusqu'à 4 m
- **Interface** : I2C
- **Interruption** : INT_DIST → PB12

#### Accéléromètre / Gyroscope ISM330DLC

- **Composant** : STMicroelectronics ISM330DLCTR
- **Axes** : 6 axes (accéléromètre + gyroscope + température)
- **Interface** : I2C, SPI
- **Interruption** : INT_ACC → PC13

#### Magnétomètre LIS2MDL

- **Composant** : STMicroelectronics LIS2MDLTR
- **Axes** : X, Y, Z
- **Type** : Magnétorésistif
- **Interface** : I2C
- **Interruption** : INT_MAG → PD1
- **Boîtier** : 12-LGA (2x2)

:::info
L'orientation des deux capteurs de l'IMU (ISM330DLC et LIS2MDL) doit être alignée pour permettre la fusion de données et le calcul de cap.
:::

#### Capteurs d'environnement

<ReleaseTabs>
<Release releases="v1a v1b">

##### Capteur de pression WSEN-PADS

- **Composant** : Wurth Elektronik 2511020213301
- **Plage** : 26 kPa à 126 kPa (absolu)
- **Résolution** : 24 bits
- **Interface** : I2C, SPI
- **Boîtier** : 10-WFLGA

##### Capteur d'humidité et température WSEN-HIDS

- **Composant** : Wurth Elektronik 2525020210001
- **Mesures** : Humidité + Température
- **Interface** : I2C, SPI

##### Capteur de luminosité, couleur et geste APDS-9960

- **Composant** : Broadcom APDS-9960
- **Fonctions** : Lumière ambiante (560 nm), couleur, détection de geste, proximité
- **Interface** : I2C
- **Boîtier** : 8-SMD

Les V1a et V1b embarquent le WSEN-PADS, le WSEN-HIDS et l'APDS-9960. Le BME280 et le BNO055 figurent dans la nomenclature de l'indice A comme variantes du schéma et ne sont pas montés sur les V1a de série (voir [Révisions](../hardware/revisions.md#capteurs-internes)).

</Release>
<Release releases="v1c">

##### Capteur de pression, humidité et température BME280

- **Composant** : Bosch BME280 (U14) ; le schéma indique « BME280 ou BME680 »
- **Mesures** : Pression + Humidité + Température
- **Interface** : I2C (bus interne I2C1), CSB relié à +3V3 par R80
- **Adresse** : 0x76 (SDO relié à GND)

Le BME280 remplace le WSEN-PADS, le WSEN-HIDS et l'APDS-9960 des releases précédentes. La V1c n'a pas de capteur de lumière, de couleur ni de geste : c'est un écart à l'exigence FCT-43.

</Release>
</ReleaseTabs>

:::tip
Le capteur de température doit être thermiquement éloigné de tout composant chauffant pour garantir la précision des mesures.
:::

### Microphone (FP5)

- **Composant** : STMicroelectronics IMP34DT05
- **Type** : Microphone MEMS PDM (Pulse Density Modulation)
- **Application** : Industrielle (haute qualité)
- **Directivité** : Omnidirectionnel
- **Signaux** :
  - `MIC_IN` (MICRO_DATA) → PA10 (STM32WB55)
  - `MIC_CLK` (MICRO_CLK) → PA3 (STM32WB55)

### Bus I2C interne

| Signal   | Pin STM32WB55 | Pin STM32F103 (V1b, V1c) | Pin STM32F103 (V1a) |
| -------- | ------------- | ------------------------ | ------------------- |
| I2C1_SCL | PB8           | PB10                     | PB6                 |
| I2C1_SDA | PB9           | PB11                     | PB7                 |

Côté STM32F103, le bus arrive sur PB10/PB11 à partir de l'indice B1 (V1b, V1c) : c'est le périphérique I2C2 du STM32F103, relié à l'I2C1 du STM32WB55 (encadré « I2C2_STM32F103 = I2C1_STM32WB55 » de la feuille FP14). Sur ces releases, PB6/PB7 portent USART1_TX/RX vers le connecteur J9. Sur les indices A et A1 (V1a), le bus arrive sur PB6/PB7, l'I2C1 du STM32F103.

[![Le STM32WB55RG, maître du bus I2C1 (PB8 SCL, PB9 SDA), et ses sept esclaves avec leur adresse 7 bits : ISM330DLC 0x6B, LIS2MDL 0x1E, VL53L1X 0x29, MCP23009 0x20, BQ27441 0x55, pont DAPLink du STM32F103 0x3B (PB10, PB11) et BME280 0x76. Pull-up R15 et R16 de 4,7 kΩ. Interruptions INT_ACC (PC13), INT_MAG (PD1), INT_DIST (PB12) et INT_EXPANDER (PB0).](/img/diagrams/bus-i2c-v1c.svg)](pathname:///img/diagrams/bus-i2c-v1c.svg)

### Extension GPIO (FP7)

L'expandeur MCP23009 fournit 8 GPIO supplémentaires, utilisés pour les boutons directionnels et les pads crocodile.

- **Composant** : Microchip MCP23009-E/MG
- **Interface** : I2C (bus interne I2C1)

| Broche MCP23009 | Pin STeaMi   | Fonction                   |
| --------------- | ------------ | -------------------------- |
| GP0             | P28          | GPIO1 (pad crocodile)      |
| GP1             | P29          | GPIO2 (pad crocodile)      |
| GP2             | P24          | GPIO3 (pad crocodile)      |
| GP3             | P25          | GPIO4 (pad crocodile)      |
| GP4             | RIGHT_BUTTON | Bouton directionnel droit  |
| GP5             | DOWN_BUTTON  | Bouton directionnel bas    |
| GP6             | LEFT_BUTTON  | Bouton directionnel gauche |
| GP7             | UP_BUTTON    | Bouton directionnel haut   |

**Signaux de contrôle :**

- **RST_EXPANDER** → PB1 (STM32WB55) : Reset de l'expandeur
- **INT_EXPANDER** → PB0 (STM32WB55) : Interruption de l'expandeur

### Connecteurs externes (FP13)

#### Connecteur Edge (micro:bit compatible)

Le connecteur edge fournit un accès aux broches P0-P20 avec support pour :

- 6 entrées analogiques (P0-P4, P10)
- GPIO numériques
- SPI (P13-P15)
- I2C (P19-P20)
- PWM (P7, P10, P11)

[![Les 25 contacts du connecteur edge compatible micro:bit, de gauche à droite sur la face avant : P0 à P20, 3V3 et GND, avec la broche du STM32WB55 et les fonctions de chaque contact. Brochage identique sur V1a, V1b et V1c.](/img/diagrams/edge-connector.svg)](pathname:///img/diagrams/edge-connector.svg)

#### Connecteur STEMMA/Qwiic

<ReleaseTabs>
<Release releases="v1a v1b">

Deux connecteurs JST PH 4 broches (S4B-PH-SM4-TB, pas 2 mm) pour capteurs I2C externes. Leur pas n'est pas celui des câbles Qwiic/STEMMA QT : c'est un écart à l'exigence FCT-52.

</Release>
<Release releases="v1c">

Deux connecteurs JST SH 4 broches (SM04B-SRSS-TB, pas 1 mm), compatibles Qwiic/STEMMA QT, pour capteurs I2C externes.

</Release>
</ReleaseTabs>

- Bus I2C3 (SCL: PC0, SDA: PC1)

#### Connecteur Jacdac

Interface série pour la connexion de modules Jacdac.

- JACDAC_DATA (nets UART2_TX/RX du schéma) → PB6/PB7, périphérique USART1 du STM32WB55
- JACDAC_P : alimentation 5V

#### Pads crocodile

Pads accessibles avec des pinces crocodile autour de la carte :

- P0, P1, P2 : entrées analogiques
- P24, P25, P28, P29 : GPIO via expandeur MCP23009
- 3V3, GND : alimentation

#### Bus SPI externe

| Signal               | Pin STM32WB55 |
| -------------------- | ------------- |
| SPI2_SCK_EDGE (P13)  | PB13          |
| SPI2_MISO_EDGE (P14) | PB14          |
| SPI2_MOSI_EDGE (P15) | PB15          |

#### Bus UART série

Ces deux broches ne sortent pas sur le connecteur edge : elles relient le STM32WB55 au STM32F103 (DAPLink). Le net `T_UART2` du schéma correspond au périphérique LPUART1 du STM32WB55, qui porte la console série (REPL MicroPython, `Serial` en Arduino), et à l'USART2 du STM32F103.

| Signal                 | Pin STM32WB55 |
| ---------------------- | ------------- |
| SERIAL_TX (T_UART2_TX) | PB11          |
| SERIAL_RX (T_UART2_RX) | PB10          |

## Voir aussi

- [Matériel](../hardware/index.md)
- [Révisions de la carte](../hardware/revisions.md)
- [Composants : Circuits intégrés](../hardware/components/integrated-circuits.md)
- [Pin Mapping : Bus internes](../hardware/pin-mapping/internal-bus.md)
- [Connecteur edge](../hardware/main-components/connectors/edge-connector.md)
- [Connecteur STEMMA/Qwiic](../hardware/main-components/connectors/stemma-qwiic.md)
