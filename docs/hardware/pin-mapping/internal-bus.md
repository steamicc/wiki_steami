---
sidebar_position: 5
title: 'Capteurs et bus internes'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Capteurs et bus internes

## Sommaire

- [Bus I2C interne (I2C1)](#bus-i2c-interne-i2c1), avec les [adresses I2C](#adresses-i2c) de chaque release
- [Bus SPI interne (SPI1) - Écran](#bus-spi-interne-spi1---écran)
- [Signaux d'interruption des capteurs](#signaux-dinterruption-des-capteurs)
- [Expandeur GPIO (MCP23009)](#expandeur-gpio-mcp23009)
- [Microphone](#microphone)
- [Buzzer](#buzzer)
- [Communication série (STM32WB55 - STM32F103)](#communication-série-stm32wb55---stm32f103)
- [Contrôle alimentation STLink](#contrôle-alimentation-stlink)

## Bus I2C interne (I2C1)

Le bus I2C1 connecte les capteurs internes, la jauge de batterie et l'expandeur GPIO.

Le schéma résume le bus de chaque release : le STM32WB55 en maître, chaque esclave avec son adresse 7 bits et les lignes d'interruption reliées au STM32WB55. Les tableaux des sections suivantes en donnent le détail. Cliquer sur le schéma pour l'ouvrir en grand.

<ReleaseTabs>
<Release releases="v1a">

[![Schéma du bus I2C1 interne de la STeaMi V1a : le STM32WB55 (PB8, PB9) est maître ; ISM330DLC 0x6B, LIS2MDL 0x1E, VL53L1X 0x29, MCP23009 0x20, BQ27441 0x55 et pont DAPLink du STM32F103 0x3B (PB6, PB7) ; APDS-9960 0x39, WSEN-PADS 0x5D et WSEN-HIDS 0x5F ; variantes du schéma non montées sur les V1a de série : BME280 0x76 et BNO055 0x28 ; interruptions INT_ACC (PC13), INT_MAG (PD1), INT_DIST (PB12) et INT_EXPANDER (PB0)](/img/diagrams/bus-i2c-v1a.svg)](pathname:///img/diagrams/bus-i2c-v1a.svg)

</Release>
<Release releases="v1b">

[![Schéma du bus I2C1 interne de la STeaMi V1b : le STM32WB55 (PB8, PB9) est maître ; ISM330DLC 0x6B, LIS2MDL 0x1E, VL53L1X 0x29, MCP23009 0x20, BQ27441 0x55, pont DAPLink du STM32F103 0x3B (PB10, PB11), APDS-9960 0x39, WSEN-PADS 0x5D et WSEN-HIDS 0x5F ; pull-up R15 et R16 de 4,7 kΩ ; interruptions INT_ACC (PC13), INT_MAG (PD1), INT_DIST (PB12) et INT_EXPANDER (PB0)](/img/diagrams/bus-i2c-v1b.svg)](pathname:///img/diagrams/bus-i2c-v1b.svg)

</Release>
<Release releases="v1c">

[![Schéma du bus I2C1 interne de la STeaMi V1c : le STM32WB55 (PB8, PB9) est maître ; ISM330DLC 0x6B, LIS2MDL 0x1E, VL53L1X 0x29, MCP23009 0x20, BQ27441 0x55, pont DAPLink du STM32F103 0x3B (PB10, PB11) et BME280 0x76 ; pull-up R15 et R16 de 4,7 kΩ ; interruptions INT_ACC (PC13), INT_MAG (PD1), INT_DIST (PB12) et INT_EXPANDER (PB0)](/img/diagrams/bus-i2c-v1c.svg)](pathname:///img/diagrams/bus-i2c-v1c.svg)

</Release>
</ReleaseTabs>

| Signal   | Pin STM32WB55 | Pin STM32F103 (V1b, V1c) | Pin STM32F103 (V1a) |
| -------- | ------------- | ------------------------ | ------------------- |
| I2C1_SCL | PB8           | PB10                     | PB6                 |
| I2C1_SDA | PB9           | PB11                     | PB7                 |

Côté STM32F103, le bus arrive sur PB10/PB11 à partir de l'indice B1 (V1b, V1c) : c'est le périphérique I2C2 du STM32F103, relié à l'I2C1 du STM32WB55 (encadré « I2C2_STM32F103 = I2C1_STM32WB55 » de la feuille FP14). Sur ces releases, PB6/PB7 portent USART1_TX/RX vers le connecteur J9. Sur les indices A et A1 (V1a), le bus arrive sur PB6/PB7, l'I2C1 du STM32F103.

### Périphériques sur I2C1

| Périphérique                                   | Composant                             | Fonction                                        | Releases      |
| ---------------------------------------------- | ------------------------------------- | ----------------------------------------------- | ------------- |
| ISM330DLCTR                                    | Accéléromètre/Gyroscope               | 6 axes + température                            | V1a, V1b, V1c |
| LIS2MDLTR                                      | Magnétomètre                          | 3 axes                                          | V1a, V1b, V1c |
| VL53L1CXV0FY/1                                 | Capteur de distance                   | Time-of-Flight                                  | V1a, V1b, V1c |
| APDS-9960                                      | Capteur optique                       | Lumière, couleur, geste, proximité              | V1a et V1b    |
| 2511020213301                                  | Capteur de pression                   | Baromètre absolu                                | V1a et V1b    |
| 2525020210001                                  | Capteur humidité/température          | Humidité + température                          | V1a et V1b    |
| [BME280](../main-components/sensors/bme280.md) | Capteur pression/humidité/température | Pression, humidité + température (adresse 0x76) | V1c           |
| BQ27441DRZR-G1A                                | Jauge de batterie                     | État de charge                                  | V1a, V1b, V1c |
| MCP23009-E/MG                                  | Expandeur GPIO                        | 8 GPIO supplémentaires                          | V1a, V1b, V1c |

Les V1a et V1b ont les mêmes capteurs (voir [Révisions](../revisions.md#capteurs-internes)). Sur la V1a, les résistances de pull-up R15/R16 du bus I2C1 ne sont pas montées ; elles valent 4,7 kΩ à partir de la V1b.

### Adresses I2C

Les adresses sont données au format 7 bits, celui qu'attendent MicroPython (`I2C.scan()`, `readfrom_mem()`) et Arduino (`Wire.beginTransmission()`). Le format 8 bits, employé par certaines fiches techniques, ajoute le bit de lecture/écriture : il double l'adresse (0x6B devient 0xD6 en écriture et 0xD7 en lecture).

<ReleaseTabs>
<Release releases="v1a v1b">

| Adresse | Composant                                              | Fonction                             |
| ------- | ------------------------------------------------------ | ------------------------------------ |
| 0x1E    | [LIS2MDL](../main-components/sensors/lis2mdl.md)       | Magnétomètre                         |
| 0x20    | [MCP23009](../main-components/buttons-audio.md)        | Expandeur GPIO                       |
| 0x29    | [VL53L1X](../main-components/sensors/vl53l1x.md)       | Distance                             |
| 0x39    | [APDS-9960](../main-components/sensors/apds9960.md)    | Lumière, couleur, geste, proximité   |
| 0x3B    | [STM32F103](../main-components/stm32f103.md) (DAPLink) | Accès à la flash et à la config zone |
| 0x55    | [BQ27441](../main-components/power/bq27441.md)         | Jauge de batterie                    |
| 0x5D    | [WSEN-PADS](../main-components/sensors/wsen-pads.md)   | Pression                             |
| 0x5F    | [WSEN-HIDS](../main-components/sensors/wsen-hids.md)   | Humidité et température              |
| 0x6B    | [ISM330DLC](../main-components/sensors/ism330dlc.md)   | Accéléromètre et gyroscope           |

Pour la V1a, la nomenclature de l'indice A liste l'APDS-9960 (0x39), le WSEN-PADS (0x5D, broche SAO reliée au 3V3), le WSEN-HIDS (0x5F), le BNO055 (0x28) et le BME280 (0x76 ; le schéma indique « BME280 ou BME680 », à la même adresse). Les schémas des indices A et A1 (feuille FP12) indiquent ces adresses. Pour l'APDS-9960, l'annotation 8 bits du schéma (0x38/0x39) est fausse, mais l'adresse 7 bits 0x39 est correcte. Le BNO055 partage INT_ACC (sur sa broche NRESET) et INT_MAG (sur sa broche INT) avec l'ISM330DLC et le LIS2MDL : le BNO055 et le BME280 sont des variantes du schéma. Le BNO055 et le BME280 ne sont pas montés sur les V1a de série (voir [Révisions](../revisions.md#capteurs-internes)). Sur la V1b, ils sont barrés au schéma B1 et absents de sa nomenclature.

</Release>
<Release releases="v1c">

| Adresse | Composant                                              | Fonction                             |
| ------- | ------------------------------------------------------ | ------------------------------------ |
| 0x1E    | [LIS2MDL](../main-components/sensors/lis2mdl.md)       | Magnétomètre                         |
| 0x20    | [MCP23009](../main-components/buttons-audio.md)        | Expandeur GPIO                       |
| 0x29    | [VL53L1X](../main-components/sensors/vl53l1x.md)       | Distance                             |
| 0x3B    | [STM32F103](../main-components/stm32f103.md) (DAPLink) | Accès à la flash et à la config zone |
| 0x55    | [BQ27441](../main-components/power/bq27441.md)         | Jauge de batterie                    |
| 0x6B    | [ISM330DLC](../main-components/sensors/ism330dlc.md)   | Accéléromètre et gyroscope           |
| 0x76    | [BME280](../main-components/sensors/bme280.md)         | Pression, humidité, température      |

</Release>
</ReleaseTabs>

Ces adresses sont celles des pilotes de [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib) (dictionnaire `ADDRESS` de [`lib/steami/steami/const.py`](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/const.py)) et du firmware [DAPLink](https://github.com/steamicc/DAPLink/blob/release_letssteam/source/board/steami/steami_i2c.h) pour le pont 0x3B. Pour reconnaître la release, la bibliothèque lit l'identifiant du BME280 (V1c), puis ceux du WSEN-HIDS, du WSEN-PADS et de l'APDS-9960 (V1a ou V1b).

:::warning Ne pas confondre 0x3B et 0x76
L'adresse 8 bits du pont DAPLink (0x76) a la même valeur que l'adresse 7 bits du BME280. En 7 bits, les deux composants sont bien distincts sur le bus : 0x3B pour le pont, 0x76 pour le BME280.
:::

## Bus SPI interne (SPI1) - Écran

Les signaux sont identiques pour les trois releases, y compris pour l'écran TFT de la V1c, malgré le suffixe `_OLED`.

| Signal                | Pin STM32WB55 | Test Point |
| --------------------- | ------------- | ---------- |
| SPI1_SCK_OLED         | PA1           | TP22       |
| SPI1_MOSI_OLED        | PB5           | TP23       |
| D/C_OLED_OR_SPI1_MISO | PB4           | TP24       |
| CS_OLED               | PD0           | TP20       |
| RST_OLED              | PA12          | TP21       |

## Signaux d'interruption des capteurs

| Signal          | Pin STM32WB55 | Capteur                             | Test Point |
| --------------- | ------------- | ----------------------------------- | ---------- |
| INT_ACC         | PC13          | ISM330DLCTR (Accéléromètre)         | TP28       |
| INT_MAG         | PD1           | LIS2MDLTR (Magnétomètre)            | TP29       |
| INT_DIST        | PB12          | VL53L1X (Distance)                  | TP27       |
| INT_PRESSURE    | -             | WSEN-PADS (Pression), V1a et V1b    | TP30       |
| INT_TEMPERATURE | -             | WSEN-HIDS (Température), V1a et V1b | TP31       |
| INT_PROXIMITY   | -             | APDS-9960 (Proximité), V1a et V1b   | TP32       |

Le point de test TP45 (feuille FP12) n'est pas une interruption : il est relié à la broche CSB (2) du BME280 (U14). Cette broche est tirée au rail d'alimentation du capteur, alimenté en 3V3 par R80 (0 Ω), ce qui impose le mode I2C. Le BME280 n'a pas de sortie d'interruption. TP45 figure sur les schémas des indices A/A1, B1 et C ; sur l'indice B1, le BME280 est barré mais TP45 reste sur ce nœud.

## Expandeur GPIO (MCP23009)

Les signaux RST_EXPANDER et INT_EXPANDER sont décrits dans la section [Expandeur GPIO : MCP23009](../main-components/buttons-audio.md#expandeur-gpio--mcp23009) de la page Boutons et buzzer. Leurs points de test (TP18, TP19) sont dans les [Points de test](./test-points.md).

## Microphone

Les signaux MIC_IN et MIC_CLK sont décrits sur la page du [microphone IMP34DT05](../main-components/sensors/imp34dt05.md).

## Buzzer

Le signal BEEPER_OUT est décrit dans la section [Buzzer](../main-components/buttons-audio.md#buzzer) de la page Boutons et buzzer. Son point de test (TP70) est dans les [Points de test](./test-points.md).

## Communication série (STM32WB55 - STM32F103)

La liaison série (net `T_UART2`) porte la console série : REPL MicroPython et `Serial` en Arduino. Ses signaux et ses broches sont décrits dans la section [La console série ne sort pas sur le connecteur](../main-components/connectors/edge-connector.md#la-console-série-ne-sort-pas-sur-le-connecteur) de la page du connecteur edge. Les points de test TP43 et TP44 sont dans les [Points de test](./test-points.md).

## Contrôle alimentation STLink

| Signal              | Pin STM32WB55 | Pin STM32F103 |
| ------------------- | ------------- | ------------- |
| ON/OFF\_+3V3_STLINK | PB2           | PB2           |

Ce signal existe à partir de la V1b. Sur la V1a, la broche PB2 du STM32WB55 porte le signal `I2C_INT`, que les schémas des indices A et A1 relient à la broche PB2 du STM32F103 (U17, broche 20). Voir [Révisions](../revisions.md#alimentation-et-microcontrôleurs).
