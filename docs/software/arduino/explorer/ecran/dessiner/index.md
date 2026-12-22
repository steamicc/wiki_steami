---
title: Dessiner
sidebar_position: 1
description: "Placer des formes, du texte et des couleurs sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore hline vline -->

# Dessiner

`SteamiDisplay` dessine des formes et du texte en pixels, dans l'image que `show()` envoie à l'écran. Pour afficher une mesure sans calculer de coordonnées, les [widgets](../widgets/index.md) de `SteamiScreen` se placent seuls sur l'écran rond.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Dessiner avec SteamiDisplay

```cpp file=.external/arduino-steami-sample/examples/ecran/bonjour/bonjour.ino

```

<EssayerExemple id="ecran/bonjour" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle vert le long du bord et Bonjour ! au centre](/img/software/arduino/jumelles/ecran-bonjour-v1c.webp)

</Release>
</ReleaseTabs>

`begin()` reconnaît la release, comme les classes des capteurs, puis démarre son écran : le SSD1327 sur une V1a ou une V1b, le GC9A01 sur une V1c. Le même programme dessine la même image sur les deux : `centerX()`, `centerY()` et `radius()` donnent le centre et le rayon de l'écran rond, `(64, 64)` et 64 sur une V1a ou une V1b, `(120, 120)` et 120 sur une V1c ; `width()` et `height()` donnent sa taille en pixels, `(0, 0)` étant le coin en haut à gauche, `x` vers la droite et `y` vers le bas. Placer les formes à partir du centre, avec des fractions du rayon, donne ainsi la même scène sur les deux écrans.

Le dessin se fait dans une image en mémoire, et rien n'apparaît avant l'appel à `show()`, qui l'envoie en entier à l'écran. Ce qui dépasse de l'écran est coupé, sans erreur. Les fonctions de dessin :

- `clear(couleur)` remplit l'image, de noir par défaut ;
- `pixel(x, y, couleur)` allume un pixel ;
- `line(x1, y1, x2, y2, couleur)` trace un segment, `hline(x, y, w, couleur)` un trait horizontal de `w` pixels et `vline(x, y, h, couleur)` un trait vertical de `h` pixels ;
- `rect(x, y, w, h, couleur)`, `circle(cx, cy, r, couleur)` et `triangle(x0, y0, x1, y1, x2, y2, couleur)` tracent un contour, et une forme pleine avec `true` en dernier argument ;
- `arc(cx, cy, r, début, étendue, couleur, épaisseur)` trace un morceau d'anneau : les angles sont en degrés, 0 en haut comme midi sur une montre, en tournant dans le sens des aiguilles ; `r` est le bord extérieur, et l'épaisseur va vers l'intérieur ;
- `text(texte, x, y, couleur)` écrit un texte (voir [Le texte](./texte.md)).

`show()` prend au moins 58 ms environ sur une V1c, dont l'image fait 115 200 octets, et 8,2 ms environ sur une V1a ou une V1b, dont l'image est 14 fois plus petite : c'est ce qui limite la vitesse d'une animation. `rotate(true)` retourne l'image de 180°, `invert(true)` inverse l'écran, `powerOff()` et `powerOn()` l'éteignent et le rallument.

L'exemple [Drawing](../../../reference/exemples/steami-board/ecran/formes.md) dessine une galerie de formes avec cette classe.

## Les formes

[Les formes](./formes.md) : un programme qui place des lignes, un carré et un disque à partir du centre et du rayon de l'écran.

## Les couleurs

[Les couleurs](./couleurs.md) : les couleurs nommées `SteamiRgb`, leur niveau de gris sur une V1a ou une V1b, et une couleur quelconque.

## Le texte

[Le texte](./texte.md) : la police de chaque écran, les accents, l'échelle, `textWidth()` et `textHeight()` pour centrer et empiler des lignes.
