---
title: Premiers montages
sidebar_position: 4
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

Un croquis sans bibliothèque de capteur : le balayage d'un servomoteur branché sur le connecteur edge, avec la bibliothèque `Servo` du cœur STM32duino. Matériel : une carte, un servomoteur et une alimentation 5 V externe. Les croquis qui pilotent les LED sont dans la page [LEDs](../explorer/led-boutons/leds.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le croquis balaie un servomoteur de −90° à +90° par pas de 10°, revient à −90°, puis le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°. La bibliothèque `Servo`, livrée avec le cœur STM32duino, produit ces impulsions sur n'importe quelle broche numérique. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P0 ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. L'en-tête du croquis parle d'un +5V que la carte n'a pas sur ce connecteur : le [connecteur edge](/docs/hardware/main-components/connectors/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : le servomoteur tourne d'un bout à l'autre, revient, puis se centre. Le moniteur série donne chaque angle et son rapport cyclique (`Angle :  -90° (rapport cyclique : 5.0 %)`), puis `✓ Test réussi!` et `Test terminé`.

Comme dans le programme MicroPython, le signal sort sur P0 et l'impulsion est réglée à la microseconde. Écart avec le programme MicroPython : P0 n'a pas de canal de timer, et le programme MicroPython produit les impulsions en logiciel, par interruptions du Timer 2 (module `servo.py`) ; la bibliothèque `Servo` n'a pas besoin de cette recherche d'un timer et d'un canal PWM pour la broche.

**En MicroPython** : [Balayage d'un servomoteur](/docs/software/micropython/apprendre/montages#pwm-servo-sweep).

```cpp file=.external/arduino-steami-sample/examples/activites/pwm-servo-sweep/pwm-servo-sweep.ino

```

<EssayerExemple id="activites/pwm-servo-sweep" source="sample" />
