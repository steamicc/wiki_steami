---
title: 'Exemple Color : couleur'
sidebar_position: 4
sidebar_label: 'Couleur'
description: 'Exemple Color de la bibliothèque Arduino STeaMi : lire les trois composantes rouge, vert et bleu de la lumière sur les V1a et V1b.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Color : couleur

Exemple **Color** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire deux fois par seconde les trois composantes rouge, vert et bleu de la lumière reçue, et signaler l'absence de mesure.

## Ce qu'on observe

Sur une V1a ou une V1b, la console écrit `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `SteamiColor`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

[![V1a et V1b : une feuille de couleur au-dessus de la carte donne trois nombres, r=120 g=98 b=75. Sur une V1c, sans capteur de couleur, la console écrit no result.](/img/diagrams/exemple-couleur.svg)](pathname:///img/diagrams/exemple-couleur.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Color/Color.ino

```

<EssayerExemple id="STEAMI_BOARD/Color" />

## Comment ça marche

`SteamiColor` utilise le même APDS-9960 que `SteamiLight`. `read(r, g, b)` remplit les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, et renvoie `true`. Contrairement à `SteamiLight`, elle renvoie `false`, avec trois `0`, quand la mesure manque : l'exemple peut écrire `no result`.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui divise les trois nombres par le plus grand et les ramène entre 0 et 255. La lecture se fige pendant que `SteamiGesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

## En MicroPython

Le même exemple s'appelle [Color](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/couleur.md) dans la couche `steami` de MicroPython : `Color` à la place de `SteamiColor`, les mêmes lignes dans la console. La lecture y renvoie le tuple `(r, g, b)`, ou `(0, 0, 0)` quand la mesure manque, et l'exemple teste `is_available()`.
