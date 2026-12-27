---
title: 'Exemple color.py : couleur'
sidebar_position: 4
sidebar_label: 'Couleur'
description: 'Exemple color.py de la couche steami de MicroPython : lire les trois composantes rouge, vert et bleu de la lumière sur les V1a et V1b.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple color.py : couleur

Exemple `color.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire deux fois par seconde les trois composantes rouge, vert et bleu de la lumière reçue, et signaler l'absence de mesure.

## Ce qu'on observe

Sur une V1a ou une V1b seulement, la console écrit `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `Color`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

[![V1a et V1b : une feuille de couleur au-dessus de la carte donne trois nombres, r=120 g=98 b=75. Sur une V1c, sans capteur de couleur, la console écrit no result.](/img/diagrams/exemple-couleur.svg)](pathname:///img/diagrams/exemple-couleur.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/color.py

```

## Comment ça marche

`Color` utilise le même APDS-9960 que `Light`. `read()` renvoie les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, sous la forme `(r, g, b)`, ou `(0, 0, 0)` quand la mesure manque. L'exemple teste `is_available()` pour écrire `no result` à la place.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui ramène le plus grand des trois à 255 et les autres en proportion : le résultat peut servir de couleur à l'écran. La lecture se fige pendant que `Gesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

## En Arduino

Le même exemple s'appelle [Color](../../../../../arduino/reference/exemples/steami-board/distance-lumiere/couleur.md) dans la bibliothèque Arduino : `SteamiColor` à la place de `Color`, les mêmes lignes dans la console. La lecture y passe par `read(r, g, b)`, qui renvoie `true` ou `false`.
