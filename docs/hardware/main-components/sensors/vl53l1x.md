---
sidebar_position: 3
title: 'VL53L1X'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Capteur de distance VL53L1X

Capteur de distance Time-of-Flight (ToF) utilisant un laser infrarouge.

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/vl53l1x-v1c.webp" alt="Gros plan de la face avant de la STeaMi V1c : le VL53L1X (U11) est entouré. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : le VL53L1X (U11) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/vl53l1x-v1b.webp" alt="Gros plan de la face avant de la STeaMi V1b : le VL53L1X (U11) est entouré. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : le VL53L1X (U11) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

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

<a href="/img/schematics/composants/vl53l1x-v1c.webp" target="_blank"><img src="/img/schematics/composants/vl53l1x-v1c.webp" alt="Bloc « Capteur de distance » de la feuille FP12 de la V1c : le VL53L1X (U11), relié au bus I2C et à la ligne INT_DIST, adresses 0x52 et 0x53." loading="lazy" width="1222" height="879" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP12-Capteurs, indice C (V1c) (PNG)](/img/schematics/FP12-Capteurs-V1c.png), ou [en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf)

- [Schéma V1c (PDF) : FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython : vl53l1x](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/vl53l1x)
- [Tous les capteurs](./index.md)
