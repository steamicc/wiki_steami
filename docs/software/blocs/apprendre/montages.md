---
title: Premiers montages
sidebar_position: 4
description: "Le balayage d'un servomoteur branché sur le connecteur edge de la carte STeaMi, en blocs."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Premiers montages

Cette page présente le balayage d'un servomoteur branché sur le connecteur edge, avec le bloc **[Servomoteur] contrôler l'angle à** de la catégorie **Actionneurs**. Les programmes qui pilotent les LED sont dans la page [Entrées et sorties](../explorer/led-boutons/leds.md).

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le programme fait tourner le servomoteur de −90° à +90° par pas de 10°, avec 0,3 seconde entre deux angles, le ramène à −90°, puis le place au centre (0°). Chaque angle s'écrit dans la console.

**Matériel** : une carte, un servomoteur et une alimentation 5 V externe pour le servomoteur. Le fil de signal du servomoteur va sur P10. La masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le [connecteur edge](/docs/hardware/main-components/connectors/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

<Blocs sample="activites/pwm-servo-sweep" alt="Programme en blocs : au démarrage, compter avec angle de -90 à 90 par pas de 10 : [Servomoteur] contrôler l'angle à angle sur la broche P10, écrire dans la console angle, attendre 0.3 seconde ; puis compter avec angle de 90 à -90 par pas de -10, avec les mêmes trois blocs ; enfin [Servomoteur] contrôler l'angle à 0 sur la broche P10" />

Le bloc **[Servomoteur] contrôler l'angle à** envoie une impulsion toutes les 20 ms : 0,6 ms à −90°, 1,55 ms à 0° et 2,5 ms à +90°. Un angle hors de −90° à +90° est ramené à la borne la plus proche. Le menu propose P7, P10 et P11, les broches qui produisent un signal carré (voir [Sortie PWM](../explorer/broches/connecteur.md#sortie-pwm)). P7 et P11 partagent leur compteur avec le buzzer : P10 est le choix le plus sûr.

**Différences avec MicroPython** : le programme MicroPython utilise P0 et des impulsions de 1 à 2 ms, et il relâche le servomoteur à la fin. Les blocs utilisent P10, une plage de 0,6 à 2,5 ms (l'angle réel dépend du servomoteur), et le servomoteur reste maintenu au centre. La console écrit l'angle seul, sans le rapport cyclique. Voir [Balayage d'un servomoteur en MicroPython](../../micropython/apprendre/montages.md#pwm-servo-sweep) et [en Arduino](../../arduino/apprendre/montages.md#pwm-servo-sweep).
