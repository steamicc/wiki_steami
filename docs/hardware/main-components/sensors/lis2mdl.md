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

## Orientation des axes

Les axes X et Y du LIS2MDL ne sont pas ceux de l'accéléromètre ISM330DLC. Avant de combiner les deux capteurs, exprimer leurs mesures dans les mêmes axes.

<img src="/img/diagrams/axes-imu-magnetometre.svg" alt="Trois schémas. Face arrière, prise USB en haut : à gauche le LIS2MDL (U9), X vers la gauche, Y vers le haut ; à droite l'ISM330DLC (U10), X vers le bas, Y vers la droite ; Z sort des deux puces vers soi. Vue de face, écran vers soi : LIS2MDL, X à droite et Y en haut ; ISM330DLC, X en bas et Y à gauche ; Z s'éloigne vers l'arrière. Champ magnétique dans les axes de l'ISM330DLC : X = −Y du LIS2MDL, Y = −X du LIS2MDL, Z = Z du LIS2MDL." loading="lazy" width="600" height="900" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />

Les axes viennent des fiches techniques ([ISM330DLC](https://www.st.com/resource/en/datasheet/ism330dlc.pdf), figure 1 ; [LIS2MDL](https://www.st.com/resource/en/datasheet/lis2mdl.pdf), figure 2) et de la position de la broche 1 sur les plans. Ils sont les mêmes sur la V1a, la V1b et la V1c. Le repère X, Y, Z imprimé à gauche de U9 montre les mêmes axes.

Dans les bibliothèques :

- Carte à plat, écran vers le haut, le cap est l'angle `atan2(−x, y)` : 0° quand le haut de l'écran (côté USB) pointe vers le nord, 90° vers l'est.
- `heading_with_tilt_compensation()` (MicroPython) et `headingWithTiltCompensation()` (Arduino) reçoivent l'accélération dans les axes de l'ISM330DLC et font elles-mêmes la correspondance. Ne pas échanger les axes avant l'appel.

## Schémas

<a href="/img/schematics/composants/lis2mdl-v1c.webp" target="_blank"><img src="/img/schematics/composants/lis2mdl-v1c.webp" alt="Bloc « Capteur magnétique » de la feuille FP12 de la V1c : le LIS2MDL (U9), relié au bus I2C et à la ligne INT_MAG, adresses 0x3C et 0x3D." loading="lazy" width="1235" height="879" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille FP12 entière, en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf). C'est la page 13 sur 16 du [schéma complet de la V1c](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF).

## Voir aussi

- [Driver MicroPython : lis2mdl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/lis2mdl)
- [Accéléromètre ISM330DLC](./ism330dlc.md) : combiner les deux capteurs
- [Tous les capteurs](./index.md)
