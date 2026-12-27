---
title: Entrée numérique
sidebar_position: 2
description: 'Lire un interrupteur branché sur une broche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Entrée numérique

![Un pont levé arrête un personnage ; le même pont baissé le laisse passer](/img/software/explorer/broches-entree-numerique-banniere.webp)

Une entrée numérique lit 0 ou 1 sur une broche : de quoi savoir si un contact est fermé. Ce croquis surveille P1 pendant 15 secondes et écrit chaque changement dans le moniteur série.

`pinMode(P1, INPUT_PULLUP)` met la broche en entrée avec la résistance de tirage interne : elle lit `HIGH` en l'air et `LOW` reliée à la masse. `INPUT_PULLDOWN` fait l'inverse, et `INPUT` seul la laisse flotter.

```cpp file=.external/arduino-steami-sample/examples/io/entree-numerique/entree-numerique.ino

```

<EssayerExemple id="io/entree-numerique" source="sample" />

## Essayer

[![Un fil part de P1 : en l'air, P1 lit 1 et le programme écrit « P1 en l'air » ; quand il touche GND, P1 lit 0 et le programme écrit « P1 relié à GND »](/img/diagrams/broches-entree-numerique.svg)](pathname:///img/diagrams/broches-entree-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), accrocher un fil à pince crocodile à l'anneau P1. Laisser l'autre bout en l'air, puis brancher la carte.
2. Lancer le croquis : le moniteur série écrit `Relier P1 à GND, pendant 15 secondes`, puis `P1 en l'air`.
3. Toucher l'anneau GND avec l'autre bout du fil : la ligne `P1 relié à GND` s'écrit. Ne pas toucher en même temps l'anneau 3V, juste à côté : relier 3V et GND met la carte en court-circuit.
4. Garder le contact : rien de plus ne s'écrit. Retirer le fil : `P1 en l'air` s'écrit de nouveau.
5. Après 15 secondes, le moniteur série écrit `Fin`. Appuyer sur le bouton Reset de la carte pour recommencer.

## Comment ça marche

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`attachInterrupt()`, voir [Timers et interruptions](/docs/software/arduino/explorer/avance/timers#attachinterrupt--interruption-sur-une-broche)).
