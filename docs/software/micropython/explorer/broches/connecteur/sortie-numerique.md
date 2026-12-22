---
title: Sortie numérique
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

<!-- cspell:ignore activites projets -->

# Sortie numérique

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce programme fait clignoter dix fois une LED branchée sur P0.

`Pin("P0", Pin.OUT)` met la broche en sortie : `value(1)` ou `on()` la met à 3,3 V, `value(0)` ou `off()` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```python file=.external/micropython-steami-sample/examples/io/sortie-numerique/main.py

```

**Dossier** : <LienSample id="io/sortie-numerique" />.

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).
