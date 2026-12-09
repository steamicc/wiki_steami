---
sidebar_position: 3
title: 'VL53L1X'
---

# Capteur de distance VL53L1X

Capteur de distance Time-of-Flight (ToF) utilisant un laser infrarouge.

## Caractéristiques

| Caractéristique | Détail                                                                               |
| --------------- | ------------------------------------------------------------------------------------ |
| Modèle          | [VL53L1CXV0FY/1](https://www.st.com/en/imaging-and-photonics-solutions/vl53l1x.html) |
| Fabricant       | STMicroelectronics                                                                   |
| Type            | Time-of-Flight (ToF)                                                                 |
| Portée          | Jusqu'à 4 m                                                                          |
| Interface       | I2C                                                                                  |
| Adresse I2C     | 0x29 (7 bits)                                                                        |
| Interruption    | INT_DIST → PB12                                                                      |
| Datasheet       | [PDF](https://www.st.com/resource/en/datasheet/vl53l1x.pdf)                          |

## Schémas

[Feuille de schéma FP12-Capteurs, indice C (V1c) (PNG)](/img/schematics/FP12-Capteurs-V1c.png), ou [en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf)

- [Schéma V1c (PDF) : FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython : vl53l1x](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x)
- [Tous les capteurs](./index.md)
