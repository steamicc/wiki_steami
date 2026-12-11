---
title: "Couleur"
sidebar_position: 4
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Couleur

<!-- ORIGINE steami-board.md#color : color -->
**Ce qu'on observe** : sur une V1a ou une V1b seulement, `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `Color`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/color.py

```

**Comment ça marche** : `Color` utilise le même APDS-9960 que `Light`. `read()` renvoie les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, sous la forme `(r, g, b)`, ou `(0, 0, 0)` quand la mesure manque. L'exemple teste `is_available()` pour écrire `no result` à la place.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui ramène le plus grand des trois à 255 et les autres en proportion : le résultat peut servir de couleur à l'écran. La lecture se fige pendant que `Gesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

L'exemple Arduino équivalent est [Color](/docs/software/arduino/exemples/steami-board/distance-lumiere/couleur).
