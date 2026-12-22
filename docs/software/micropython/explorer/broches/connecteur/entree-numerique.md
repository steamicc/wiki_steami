---
title: Entrée numérique
sidebar_position: 2
description: 'Lire un interrupteur branché sur une broche.'
---

<!-- cspell:ignore activites projets -->

# Entrée numérique

Une entrée numérique lit 0 ou 1 sur une broche : de quoi savoir si un contact est fermé. Ce programme surveille P1 pendant 15 secondes et écrit chaque changement dans la console.

`Pin("P1", Pin.IN, Pin.PULL_UP)` met la broche en entrée avec la résistance de tirage interne : elle lit 1 en l'air et 0 reliée à la masse. `Pin.PULL_DOWN` fait l'inverse, et `Pin.IN` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```python file=.external/micropython-steami-sample/examples/io/entree-numerique/main.py

```

**Dossier** : <LienSample id="io/entree-numerique" />.

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`Pin.irq()`, voir [Timers et interruptions](/docs/software/micropython/explorer/avance/timers#pinirq--interruption-sur-une-broche)).
