---
title: Dessiner
sidebar_position: 1
description: "Placer des formes, du texte et des couleurs sur l'écran."
---

import TOCInline from '@theme/TOCInline';

# Dessiner

Les blocs de dessin placent des formes et du texte sur l'écran, dans un repère de 128 × 128. Pour afficher une mesure sans calculer de coordonnées, les [widgets](../widgets/index.md) se placent seuls sur l'écran rond.

<ChoixEditeur />

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Coordonnées et mise à l'échelle

Les positions et les tailles se donnent dans un repère de 128 × 128, quelle que soit la carte : x de 0 (à gauche) à 127 (à droite), y de 0 (en haut) à 127 (en bas). Le point (64, 64) est le centre. Chaque valeur est convertie en pixels de l'écran : sur la V1c, de 240 pixels, le dessin garde la même place.

![L'image est un carré de 128 pixels de côté, dont l'écran rond montre le disque inscrit. Le point (0, 0) est le coin en haut à gauche, x va vers la droite et y vers le bas. Le centre est (64, 64). Un point d'exemple est placé en (96, 32). Les coins ne s'affichent pas.](/img/diagrams/accueil-dessiner-blocs.svg)

<Vittascience>

Les blocs de formes et **allumer le point …** ont un choix **unité**, que montre le bouton **+** du bloc : **128 x 128**, le repère ci-dessus, ou **pixels**, les vrais pixels de l'écran. Le bloc **afficher le texte … au pixel x … y …** travaille lui aussi en vrais pixels, et **convertir … en pixels** change une longueur du repère de 128 en pixels de l'écran.

</Vittascience>

<MakeCode>

Le **+** des blocs de formes, de **allumer le point …** et de **afficher le texte … à la position x … y …** ajoute un choix **unité** : **grille de 128**, le repère ci-dessus, ou **pixels**, les vrais pixels de l'écran. Le bloc **… de la grille en pixels** change une longueur du repère de 128 en pixels de l'écran.

</MakeCode>

## Les formes

[Les formes](./formes.md) : dessiner un cercle, un rectangle, une ligne, un triangle et un arc dans le repère de 128 × 128.

## Le texte

[Le texte](./texte.md) : afficher un texte, et mesurer sa place pour le centrer.

## Les couleurs

[Les couleurs](./couleurs.md) : l'entrée **couleur** des blocs de dessin, les couleurs nommées et une couleur quelconque.
