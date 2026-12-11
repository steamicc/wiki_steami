---
sidebar_position: 2
title: 'LIS2MDL'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Magnétomètre LIS2MDL

Magnétomètre 3 axes magnétorésistif pour la mesure du champ magnétique et le calcul de cap (boussole).

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/lis2mdl-v1c.webp" alt="Gros plan de la face arrière de la STeaMi V1c : le LIS2MDL (U9) est entouré. À côté, la face arrière entière, réduite, avec le cadre du gros plan." loading="lazy" width="910" height="450" style={{width: '100%', maxWidth: '910px', height: 'auto'}} />
<figcaption>Face arrière : le LIS2MDL (U9) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/lis2mdl-v1b.webp" alt="Gros plan de la face arrière de la STeaMi V1b : le LIS2MDL (U9) est entouré. À côté, la face arrière entière, réduite, avec le cadre du gros plan." loading="lazy" width="911" height="450" style={{width: '100%', maxWidth: '911px', height: 'auto'}} />
<figcaption>Face arrière : le LIS2MDL (U9) est entouré. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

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

<a href="/img/schematics/composants/lis2mdl-v1c.webp" target="_blank"><img src="/img/schematics/composants/lis2mdl-v1c.webp" alt="Bloc « Capteur magnétique » de la feuille FP12 de la V1c : le LIS2MDL (U9), relié au bus I2C et à la ligne INT_MAG, adresses 0x3C et 0x3D." loading="lazy" width="1235" height="879" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP12-Capteurs, indice C (V1c) (PNG)](/img/schematics/FP12-Capteurs-V1c.png), ou [en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf)

- [Schéma V1c (PDF) : FP12, page 13/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Driver MicroPython : lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)
- [Accéléromètre ISM330DLC](./ism330dlc.md) : alignement IMU requis
- [Tous les capteurs](./index.md)
