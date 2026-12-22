---
title: Premiers montages
sidebar_position: 4
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Premiers montages

Un programme sans bibliothèque de capteur : le balayage d'un servomoteur branché sur le connecteur edge, avec le module `servo.py`. Matériel : une carte, un servomoteur et une alimentation 5 V externe. Les programmes qui pilotent les LED sont dans la page [Entrées et sorties](../explorer/led-boutons/leds.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le programme balaie le servomoteur de −90° à +90° par pas de 10° (0,3 s entre deux angles), revient à −90° et le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°. P0 n'a pas de canal de timer, et le Timer 1 sert au buzzer : le module `servo.py`, à côté de `main.py`, produit les impulsions par interruptions du Timer 2, sur n'importe quelle broche, comme la bibliothèque `Servo` d'Arduino. Le servomoteur est relâché à la fin, même si le programme est interrompu. Le test tourne une fois : relancer le programme, ou appuyer sur RESET, pour le rejouer.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P0 (`SERVO_BROCHE` dans `main.py`) ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le [connecteur edge](/docs/hardware/main-components/connectors/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : la console donne chaque angle et son rapport cyclique (`Angle :  -90° (rapport cyclique : 5.0 %)`, de 5,0 % à 10,0 %), puis `✓ Test réussi!`. Le servomoteur tourne d'un bout à l'autre, revient, puis se centre.

En cas de servomoteur immobile ou tremblant, vérifier l'alimentation 5 V (un servomoteur tire des pointes de courant), la masse commune et le câblage du signal.

```python file=.external/micropython-steami-sample/examples/activites/pwm-servo-sweep/main.py

```

**Dossier** : <LienSample id="activites/pwm-servo-sweep" />.

**En Arduino** : [Balayage d'un servomoteur](../../arduino/apprendre/montages.md#pwm-servo-sweep).
