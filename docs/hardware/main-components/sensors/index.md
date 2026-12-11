---
sidebar_position: 3
title: 'Capteurs'
---

# Capteurs internes

La carte STeaMi intègre des capteurs couvrant distance, mouvement, environnement et son, ainsi que la lumière sur la V1a et la V1b. Les capteurs d'environnement dépendent de la release (voir [Révisions](../../revisions.md#capteurs-internes)). Les capteurs I2C sont regroupés sur le bus I2C1 interne ; certains disposent de lignes d'interruption individuelles.

## Bus I2C interne

[![Schéma du bus I2C1 interne de la STeaMi V1c : le STM32WB55 est maître ; ISM330DLC 0x6B, LIS2MDL 0x1E, VL53L1X 0x29, MCP23009 0x20, BQ27441 0x55, pont DAPLink du STM32F103 0x3B et BME280 0x76 ; pull-up R15 et R16 de 4,7 kΩ ; interruptions INT_ACC, INT_MAG, INT_DIST et INT_EXPANDER](/img/diagrams/bus-i2c-v1c.svg)](pathname:///img/diagrams/bus-i2c-v1c.svg)

Bus I2C1 de la V1c, avec les adresses et les lignes d'interruption.

| Signal   | Pin STM32WB55 | Pin STM32F103 (V1b, V1c) | Pin STM32F103 (V1a) |
| -------- | ------------- | ------------------------ | ------------------- |
| I2C1_SCL | PB8           | PB10                     | PB6                 |
| I2C1_SDA | PB9           | PB11                     | PB7                 |

Côté STM32F103, le bus arrive sur PB10/PB11 à partir de l'indice B1 (V1b, V1c) : c'est le périphérique I2C2 du STM32F103, relié à l'I2C1 du STM32WB55 (encadré « I2C2_STM32F103 = I2C1_STM32WB55 » de la feuille FP14). Sur ces releases, PB6/PB7 portent USART1_TX/RX vers le connecteur J9. Sur les indices A et A1 (V1a), le bus arrive sur PB6/PB7, l'I2C1 du STM32F103.

Les adresses I2C des capteurs, release par release, sont regroupées dans [Capteurs et bus internes](../../pin-mapping/internal-bus.md#adresses-i2c), avec un [schéma du bus](../../pin-mapping/internal-bus.md#bus-i2c-interne-i2c1) qui montre aussi les lignes d'interruption.

## Liste des capteurs

| Capteur                                      | Modèle    | Mesures                        | Releases      | Page                       |
| -------------------------------------------- | --------- | ------------------------------ | ------------- | -------------------------- |
| [Accéléromètre/Gyroscope](./ism330dlc.md)    | ISM330DLC | 6 axes + température           | V1a, V1b, V1c | [Détail →](./ism330dlc.md) |
| [Magnétomètre](./lis2mdl.md)                 | LIS2MDL   | 3 axes magnétiques             | V1a, V1b, V1c | [Détail →](./lis2mdl.md)   |
| [Distance](./vl53l1x.md)                     | VL53L1X   | Time-of-Flight, 0-4 m          | V1a, V1b, V1c | [Détail →](./vl53l1x.md)   |
| [Pression](./wsen-pads.md)                   | WSEN-PADS | 26-126 kPa, 24 bits            | V1a et V1b    | [Détail →](./wsen-pads.md) |
| [Humidité/Température](./wsen-hids.md)       | WSEN-HIDS | RH + °C                        | V1a et V1b    | [Détail →](./wsen-hids.md) |
| [Lumière/Geste](./apds9960.md)               | APDS-9960 | ALS, couleur, proximité, geste | V1a et V1b    | [Détail →](./apds9960.md)  |
| [Pression/Humidité/Température](./bme280.md) | BME280    | Pression, RH + °C              | V1c           | [Détail →](./bme280.md)    |
| [Microphone](./imp34dt05.md)                 | IMP34DT05 | PDM MEMS omnidirectionnel      | V1a, V1b, V1c | [Détail →](./imp34dt05.md) |

## Schémas

<a href="/img/schematics/composants/capteurs-v1c.webp" target="_blank"><img src="/img/schematics/composants/capteurs-v1c.webp" alt="Feuille FP12 de la V1c, sans le cartouche : les blocs du VL53L1X, de l'ISM330DLC, du LIS2MDL et du BME280, et les lignes I2C et d'interruption qu'ils partagent." loading="lazy" width="2400" height="919" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP12-Capteurs, indice C (V1c) (PNG)](/img/schematics/FP12-Capteurs-V1c.png), ou [en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf)

- [Schéma V1c (PDF) : FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Conception : Capteurs](../../../design/sensors.md)
- [Pin Mapping : Bus internes](../../pin-mapping/internal-bus.md)
- [Vue d'ensemble du matériel](../../index.md)
