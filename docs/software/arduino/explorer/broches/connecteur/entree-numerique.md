---
title: Entrée numérique
sidebar_position: 2
description: 'Lire un interrupteur branché sur une broche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Entrée numérique

Une entrée numérique lit 0 ou 1 sur une broche : de quoi savoir si un contact est fermé. Ce croquis surveille P1 pendant 15 secondes et écrit chaque changement dans le moniteur série.

`pinMode(P1, INPUT_PULLUP)` met la broche en entrée avec la résistance de tirage interne : elle lit `HIGH` en l'air et `LOW` reliée à la masse. `INPUT_PULLDOWN` fait l'inverse, et `INPUT` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```cpp file=.external/arduino-steami-sample/examples/io/entree-numerique/entree-numerique.ino

```

<EssayerExemple id="io/entree-numerique" source="sample" />

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`attachInterrupt()`, voir [Timers et interruptions](/docs/software/arduino/explorer/avance/timers#attachinterrupt--interruption-sur-une-broche)).
