---
title: Sortie numérique
sidebar_position: 1
description: 'Mettre une broche à 0 ou à 3,3 V.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets numerique -->

# Sortie numérique

Une sortie numérique met une broche à 3,3 V ou à 0 V : de quoi allumer une LED. Ce croquis fait clignoter dix fois une LED branchée sur P0.

`pinMode(P0, OUTPUT)` met la broche en sortie : `digitalWrite(P0, HIGH)` la met à 3,3 V, `digitalWrite(P0, LOW)` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```cpp file=.external/arduino-steami-sample/examples/io/sortie-numerique/sortie-numerique.ino

```

<EssayerExemple id="io/sortie-numerique" source="sample" />

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).
