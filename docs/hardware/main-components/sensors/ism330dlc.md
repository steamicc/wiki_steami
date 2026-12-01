---
sidebar_position: 1
title: 'ISM330DLC'
---

# Accéléromètre / Gyroscope — ISM330DLC

IMU 6 axes mesurant accélération, rotation et température. L'orientation de l'IMU doit être alignée avec le magnétomètre LIS2MDL pour la fusion de données.

## Caractéristiques

| Caractéristique | Détail                                                               |
| --------------- | -------------------------------------------------------------------- |
| Modèle          | [ISM330DLCTR](https://www.st.com/en/mems-and-sensors/ism330dlc.html) |
| Fabricant       | STMicroelectronics                                                   |
| Type            | 6 axes (accéléromètre + gyroscope + température)                     |
| Interface       | I2C / SPI                                                            |
| Adresse I2C     | 0x6B (7 bits)                                                        |
| Interruption    | INT_ACC → PC13                                                       |
| Boîtier         | LGA-14 (2.5x3)                                                       |
| Datasheet       | [PDF](https://www.st.com/resource/en/datasheet/ism330dlc.pdf)        |

## Schémas

L'image ci-dessous vient du schéma de l'indice B1 (V1b). Elle montre aussi l'APDS-9960, le WSEN-PADS et le WSEN-HIDS, absents de la feuille FP12 de l'indice C (V1c). Le lien mène à la feuille de l'indice C.

[![Schéma FP12-Capteurs](/img/schematics/FP12-Capteurs.png)](/docs/schematics/FP12-Capteurs.pdf)

- [Schéma V1c (PDF) — FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython — ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)
- [Magnétomètre LIS2MDL](./lis2mdl) — alignement IMU requis
- [Tous les capteurs](./)
