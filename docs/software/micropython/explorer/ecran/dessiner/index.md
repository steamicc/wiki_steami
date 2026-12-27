---
title: Dessiner
sidebar_position: 1
description: "Placer des formes, du texte et des couleurs sur l'écran."
---

import TOCInline from '@theme/TOCInline';

# Dessiner

Les fonctions de dessin de `Screen` placent des formes et du texte en pixels, dans l'image que `show()` envoie à l'écran (voir [Premier programme](../index.md#premier-programme)). Pour afficher une mesure sans calculer de coordonnées, les [widgets](../widgets/index.md) se placent seuls sur l'écran rond.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Coordonnées et mise à l'échelle

`(0, 0)` est le coin en haut à gauche de l'image, `x` va vers la droite et `y` vers le bas. Les propriétés de `Screen` donnent la géométrie de l'écran de la carte :

![L'image est un carré de 240 pixels de côté, dont l'écran rond montre le disque inscrit. Le point (0, 0) est le coin en haut à gauche, x va vers la droite et y vers le bas. Le centre est (120, 120). Un point d'exemple est placé en (180, 60). Les coins ne s'affichent pas.](/img/diagrams/accueil-dessiner.svg)

| Propriété                       | V1a, V1b (128 px) | V1c (240 px) |
| ------------------------------- | :---------------: | :----------: |
| `screen.width`, `screen.height` |        128        |     240      |
| `screen.center`                 |     (64, 64)      |  (120, 120)  |
| `screen.radius`                 |        64         |     120      |
| `screen.k`                      |         1         |      2       |
| `screen.u(56)`                  |        56         |     105      |

Les widgets et le texte placé à une position cardinale sont conçus pour l'écran de 128 pixels et agrandis sur celui de 240 : leurs traits et leurs caractères le sont par le facteur `screen.k`, leurs positions dans le rapport 240/128. Les formes et le texte placé en `(x, y)` prennent, eux, des pixels réels. Pour qu'un dessin garde les mêmes proportions sur les deux écrans, placer les formes à partir de `center` et de `radius`, ou convertir une longueur donnée pour l'écran de 128 pixels avec `screen.u(v)` (`v × largeur / 128`, arrondi vers zéro).

## Les fonctions de dessin

Les fonctions de dessin de `Screen`, en pixels réels :

- `pixel(x, y, couleur)` allume un pixel ;
- `line(x1, y1, x2, y2, couleur)` trace un segment ;
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` × `h` pixels, et un rectangle plein avec `fill=True` ;
- `circle(cx, cy, r, couleur)` trace un cercle, et un disque avec `fill=True` ;
- `text(texte, at=(x, y))` écrit un texte (voir [Le texte](./texte.md)).

La couleur est facultative : blanc par défaut. L'écran est rond : les coins de l'image ne s'affichent pas.

## Les formes

[Les formes](./formes.md) : un programme qui place un cercle, des lignes, un carré et un disque à partir du centre et du rayon de l'écran.

## Le texte

[Le texte](./texte.md) : `text()` en pixels ou à une position cardinale, la police de chaque écran, les accents, `text_width()` et `text_height()` pour centrer et empiler des lignes.

## Les couleurs

[Les couleurs](./couleurs.md) : les neuf couleurs nommées, leur niveau de gris sur une V1a ou une V1b et la palette de 16 couleurs de la V1c.
