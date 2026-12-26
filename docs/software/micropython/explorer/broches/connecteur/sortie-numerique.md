---
title: Sortie numérique
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

<!-- cspell:ignore activites projets -->

# Sortie numérique

![Un interrupteur levé allume une ampoule ; un autre, baissé, laisse la sienne éteinte](/img/software/explorer/broches-sortie-numerique-banniere.webp)

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce programme fait clignoter dix fois une LED branchée sur P0.

`Pin("P0", Pin.OUT)` met la broche en sortie : `value(1)` ou `on()` la met à 3,3 V, `value(0)` ou `off()` à 0 V.

```python file=.external/micropython-steami-sample/examples/io/sortie-numerique/main.py

```

**Dossier** : <LienSample id="io/sortie-numerique" />.

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P0 et GND, patte longue du côté de P0 ; P0 à 3,3 V, la LED s'allume 250 ms, P0 à 0 V, elle s'éteint 250 ms, 10 fois de suite](/img/diagrams/broches-sortie-numerique.svg)](pathname:///img/diagrams/broches-sortie-numerique.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P0. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le programme : la LED clignote 10 fois, 250 ms allumée, 250 ms éteinte.
3. Regarder la fin : après le dixième clignotement, la LED reste éteinte.
4. Débrancher la carte, retourner la LED, puis recommencer : la LED reste éteinte, car elle ne laisse passer le courant que dans un sens.

## Comment ça marche

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).
