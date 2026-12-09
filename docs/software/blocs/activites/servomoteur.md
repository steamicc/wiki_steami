---
title: Servomoteur
sidebar_position: 6
description: "Le balayage d'un servomoteur branché sur le connecteur edge de la carte STeaMi : pas de programme en blocs, renvoi vers MicroPython et Arduino."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Servomoteur

Cette page présente le balayage d'un servomoteur branché sur le connecteur edge. Cette activité n'a pas de programme en blocs : elle existe [en MicroPython](../../micropython/activites/servomoteur) et [en Arduino](../../arduino/activites/servomoteur). Les programmes qui pilotent les LED sont dans la page [Entrées et sorties](../io/leds).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balayage d'un servomoteur {#pwm-servo-sweep}

**Matériel** : une carte, un servomoteur et une alimentation 5 V externe pour le servomoteur. La masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

Les blocs **Actionneurs** commandent un servomoteur branché sur les broches P7, P10 ou P11, qui produisent un signal carré (voir [Sortie PWM](../io/broches#sortie-pwm)). Le balayage de −90° à +90° par pas de 10°, avec le rapport cyclique affiché dans la console, est écrit en MicroPython et en Arduino :

- [Balayage d'un servomoteur en MicroPython](../../micropython/activites/servomoteur#pwm-servo-sweep) ;
- [Balayage d'un servomoteur en Arduino](../../arduino/activites/servomoteur#pwm-servo-sweep).
