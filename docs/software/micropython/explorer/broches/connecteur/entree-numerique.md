---
title: Entrée numérique
sidebar_position: 2
description: 'Lire un interrupteur branché sur une broche.'
---

<!-- cspell:ignore activites projets -->

# Entrée numérique

![Un pont levé arrête un personnage ; le même pont baissé le laisse passer](/img/software/explorer/broches-entree-numerique-banniere.webp)

Une entrée numérique lit 0 ou 1 sur une broche : de quoi savoir si un contact est fermé. Ce programme surveille P1 pendant 15 secondes et écrit chaque changement dans la console.

`Pin("P1", Pin.IN, Pin.PULL_UP)` met la broche en entrée avec la résistance de tirage interne : elle lit 1 en l'air et 0 reliée à la masse. `Pin.PULL_DOWN` fait l'inverse, et `Pin.IN` seul la laisse flotter.

```python file=.external/micropython-steami-sample/examples/io/entree-numerique/main.py

```

**Dossier** : <LienSample id="io/entree-numerique" />.

## Essayer

[![Un fil part de P1 : en l'air, P1 lit 1 et le programme écrit « P1 en l'air » ; quand il touche GND, P1 lit 0 et le programme écrit « P1 relié à GND »](/img/diagrams/broches-entree-numerique.svg)](pathname:///img/diagrams/broches-entree-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), accrocher un fil à pince crocodile à l'anneau P1. Laisser l'autre bout en l'air, puis brancher la carte.
2. Lancer le programme : la console écrit `Relier P1 à GND, pendant 15 secondes`, puis `P1 en l'air`.
3. Toucher l'anneau GND avec l'autre bout du fil : la ligne `P1 relié à GND` s'écrit. Ne pas toucher en même temps l'anneau 3V, juste à côté : relier 3V et GND met la carte en court-circuit.
4. Garder le contact : rien de plus ne s'écrit. Retirer le fil : `P1 en l'air` s'écrit de nouveau.
5. Après 15 secondes, le programme s'arrête. Le relancer pour recommencer.

## Comment ça marche

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`Pin.irq()`, voir [Timers et interruptions](/docs/software/micropython/explorer/avance/timers#pinirq--interruption-sur-une-broche)).
