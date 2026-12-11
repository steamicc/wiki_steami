---
sidebar_position: 1
title: 'ISM330DLC'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Accéléromètre / Gyroscope ISM330DLC

IMU 6 axes mesurant accélération, rotation et température. L'orientation de l'IMU doit être alignée avec le magnétomètre LIS2MDL pour la fusion de données.

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/ism330dlc-v1c.webp" alt="Gros plan de la face arrière de la STeaMi V1c : le ISM330DLC (U10) est entouré. À côté, la face arrière entière, réduite, avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : le ISM330DLC (U10) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/ism330dlc-v1b.webp" alt="Gros plan de la face arrière de la STeaMi V1b : le ISM330DLC (U10) est entouré. À côté, la face arrière entière, réduite, avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : le ISM330DLC (U10) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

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

<a href="/img/schematics/composants/ism330dlc-v1c.webp" target="_blank"><img src="/img/schematics/composants/ism330dlc-v1c.webp" alt="Bloc « Capteur Gyroscopique & d'accélération » de la feuille FP12 de la V1c : l'ISM330DLC (U10), relié au bus I2C et à la ligne INT_ACC, adresses 0xD6 et 0xD7." loading="lazy" width="1162" height="879" style={{width: '100%', maxWidth: '872px', height: 'auto'}} /></a>

[Feuille de schéma FP12-Capteurs, indice C (V1c) (PNG)](/img/schematics/FP12-Capteurs-V1c.png), ou [en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf)

- [Schéma V1c (PDF) : FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython : ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)
- [Magnétomètre LIS2MDL](./lis2mdl.md) : alignement IMU requis
- [Tous les capteurs](./index.md)
