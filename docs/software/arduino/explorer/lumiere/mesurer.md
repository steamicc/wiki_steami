---
title: Mesurer la lumière et la couleur
sidebar_position: 1
description: 'La lumière ambiante et ses parts de rouge, de vert et de bleu.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer la lumière et la couleur

Ce croquis écrit dans le moniteur série, deux fois par seconde, la lumière reçue par le capteur et ses parts de rouge, de vert et de bleu. Il demande une V1a ou une V1b.

```cpp file=.external/arduino-steami-sample/examples/lumiere/couleur/couleur.ino

```

<EssayerExemple id="lumiere/couleur" source="sample" />

`SteamiLight` et `SteamiColor` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux ni de couleur prête à afficher. `couleur.read(rouge, vert, bleu)` remplit les trois composantes et renvoie `false` si la mesure manque ; `red()`, `green()` et `blue()` en lisent une seule.

Sur une V1c, le croquis affiche le message `E20` (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)) et des mesures à 0.
