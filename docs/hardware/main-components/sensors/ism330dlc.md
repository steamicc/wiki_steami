---
sidebar_position: 1
title: 'ISM330DLC'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Accéléromètre / Gyroscope ISM330DLC

IMU 6 axes mesurant accélération, rotation et température. Ses axes X et Y ne sont pas ceux du magnétomètre LIS2MDL : en tenir compte pour combiner les deux capteurs (voir [Orientation des axes](#orientation-des-axes)).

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

## Orientation des axes

<img src="/img/diagrams/axes-imu-magnetometre.svg" alt="Trois schémas. Face arrière, prise USB en haut : à gauche le LIS2MDL (U9), X vers la gauche, Y vers le haut ; à droite l'ISM330DLC (U10), X vers le bas, Y vers la droite ; Z sort des deux puces vers soi. Vue de face, écran vers soi : LIS2MDL, X à droite et Y en haut ; ISM330DLC, X en bas et Y à gauche ; Z s'éloigne vers l'arrière. Champ magnétique dans les axes de l'ISM330DLC : X = −Y du LIS2MDL, Y = −X du LIS2MDL, Z = Z du LIS2MDL." loading="lazy" width="600" height="900" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />

Les axes viennent des fiches techniques ([ISM330DLC](https://www.st.com/resource/en/datasheet/ism330dlc.pdf), figure 1 ; [LIS2MDL](https://www.st.com/resource/en/datasheet/lis2mdl.pdf), figure 2) et de la position de la broche 1 sur les plans. Ils sont les mêmes sur la V1a, la V1b et la V1c. Les bibliothèques donnent les valeurs dans les axes de la puce, sans les changer : à plat, écran vers le haut, Z pointe vers le bas et l'accélération lue sur Z vaut environ −1 g.

:::note Repère imprimé près de U10
Le repère X, Y, Z imprimé sur la face arrière à côté de U10 (X vers la gauche, Y vers le bas) ne correspond pas aux axes de l'ISM330DLC. Se fier au schéma ci-dessus.
:::

Les valeurs lues dans chaque position de la carte sont illustrées dans [Mouvement](/docs/software/micropython/explorer/mouvement/).

## Schémas

<a href="/img/schematics/composants/ism330dlc-v1c.webp" target="_blank"><img src="/img/schematics/composants/ism330dlc-v1c.webp" alt="Bloc « Capteur Gyroscopique & d'accélération » de la feuille FP12 de la V1c : l'ISM330DLC (U10), relié au bus I2C et à la ligne INT_ACC, adresses 0xD6 et 0xD7." loading="lazy" width="1162" height="879" style={{width: '100%', maxWidth: '872px', height: 'auto'}} /></a>

[Feuille FP12 entière, en PDF](/docs/schematics/FP12-Capteurs-V1c.pdf). C'est la page 13 sur 16 du [schéma complet de la V1c](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF).

## Voir aussi

- [Driver MicroPython : ism330dl](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ism330dl)
- [Magnétomètre LIS2MDL](./lis2mdl.md) : combiner les deux capteurs
- [Tous les capteurs](./index.md)
