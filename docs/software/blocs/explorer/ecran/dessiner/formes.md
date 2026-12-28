---
title: Les formes
sidebar_position: 1
description: "Dessiner des lignes, des cercles et des rectangles sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Les formes

<Blocs sample="ecran/formes" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner un cercle vide de centre x 64 y 64 et de rayon 40, dessiner un rectangle vide en x 34 y 34 de largeur 60 et hauteur 60, dessiner une ligne de (24, 64) à (104, 64), dessiner un triangle vide (64, 24), (29, 84), (99, 84), montrer l'image" />

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle, un carré, une ligne horizontale et un triangle, centrés, en blanc](/img/software/blocs/ecran-formes-v1c.webp)

</Release>
</ReleaseTabs>

Le cercle, le rectangle et le triangle ont le choix **vide** ou **plein**. D'autres blocs dessinent un arc (<Selon vittascience="[Écran] dessiner un arc …" makecode="dessiner un arc …" />) et allument un pixel (<Selon vittascience="[Écran] allumer le pixel …" makecode="allumer le point …" />).
