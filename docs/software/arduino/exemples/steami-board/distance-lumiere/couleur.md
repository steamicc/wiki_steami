---
title: "Couleur"
sidebar_position: 4
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Couleur

<!-- ORIGINE steami-board.md#color : Color -->
**Ce qu'on observe** : sur une V1a ou une V1b, `Colour sensor: APDS-9960`, puis deux fois par seconde trois nombres, par exemple `r=120 g=98 b=75`. Sur une V1c, la console écrit le message `E20` de `SteamiColor`, puis `No colour sensor: not on this board`, et ensuite `no result` deux fois par seconde.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Color/Color.ino

```

**Comment ça marche** : `SteamiColor` utilise le même APDS-9960 que `SteamiLight`. `read(r, g, b)` remplit les nombres bruts de trois photodiodes placées derrière un filtre rouge, vert et bleu, et renvoie `true`. Contrairement à `SteamiLight`, elle renvoie `false`, avec trois `0`, quand la mesure manque : l'exemple peut écrire `no result`.

Les trois nombres augmentent tous avec la quantité de lumière : c'est leur proportion qui renseigne sur la couleur, pas leur valeur. La classe offre aussi `rgb()`, qui divise les trois nombres par le plus grand et les ramène entre 0 et 255. La lecture se fige pendant que `SteamiGesture` suit une main, ce qui ne concerne que les programmes qui utilisent aussi cette classe.

<EssayerExemple id="STEAMI_BOARD/Color" />
