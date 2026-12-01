---
sidebar_position: 2
title: 'LIS2MDL'
---

# Magnétomètre — LIS2MDL

Magnétomètre 3 axes magnétorésistif pour la mesure du champ magnétique et le calcul de cap (boussole).

## Caractéristiques

| Caractéristique | Détail                                                           |
| --------------- | ---------------------------------------------------------------- |
| Modèle          | [LIS2MDLTR](https://www.st.com/en/mems-and-sensors/lis2mdl.html) |
| Fabricant       | STMicroelectronics                                               |
| Type            | 3 axes magnétorésistif                                           |
| Interface       | I2C                                                              |
| Adresse I2C     | 0x1E (7 bits)                                                    |
| Interruption    | INT_MAG → PD1                                                    |
| Boîtier         | 12-LGA (2x2)                                                     |
| Datasheet       | [PDF](https://www.st.com/resource/en/datasheet/lis2mdl.pdf)      |

:::info
L'orientation des deux capteurs de l'IMU (ISM330DLC et LIS2MDL) doit être alignée pour permettre la fusion de données et le calcul de cap.
:::

## Schémas

L'image ci-dessous vient du schéma de l'indice B1 (V1b). Elle montre aussi l'APDS-9960, le WSEN-PADS et le WSEN-HIDS, absents de la feuille FP12 de l'indice C (V1c). Le lien mène à la feuille de l'indice C.

[![Schéma FP12-Capteurs](/img/schematics/FP12-Capteurs.png)](/docs/schematics/FP12-Capteurs.pdf)

- [Schéma V1c (PDF) — FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython — lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)
- [Accéléromètre ISM330DLC](./ism330dlc) — alignement IMU requis
- [Tous les capteurs](./)
