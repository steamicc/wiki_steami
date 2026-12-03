---
title: LED et servomoteur
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';

# LED et servomoteur

Trois petits programmes sans bibliothèque de capteur : les LED de la carte et un servomoteur branché sur le connecteur edge.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Allumer les LED une fois {#led-basic-toggle}

Le programme allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune, avec `pyb.LED`. Pour revoir la séquence, relancer le programme, ou appuyer sur RESET quand il est installé sur la carte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans la console.

En MicroPython, `pyb.LED(1)` est la rouge, `pyb.LED(2)` la verte et `pyb.LED(3)` la bleue ; en Arduino, `LED1` est la bleue. Désigner les LED par leur nom évite la confusion (voir [LEDs](../io#leds)).

**Programme** : [led/basic_toggle](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/basic_toggle).

**En Arduino** : [Allumer les LED une fois](../../arduino/activites/led-et-servomoteur#led-basic-toggle).

## Faire clignoter les LED {#led-blink}

Le programme fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**Programme** : [led/blink](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/blink).

**En Arduino** : [Faire clignoter les LED](../../arduino/activites/led-et-servomoteur#led-blink).

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le programme cherche d'abord un timer et un canal PWM qui acceptent la broche du servomoteur, en essayant les timers un par un, puis balaie le servomoteur de −90° à +90° par pas de 10°, revient à −90° et le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P11 (`DEFAULT_PIN` dans `main.py`) ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. Le README du programme parle d'un +5V que la carte n'a pas sur ce connecteur : le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : la console suit la recherche du timer (`Essai: Timer 1 Canal 1...`), puis donne chaque angle et son rapport cyclique (`Angle:  -90° (duty: 5.0%)`) et `✓ Test réussi!`. Le servomoteur tourne d'un bout à l'autre, revient, puis se centre.

Défauts du programme, corrigés dans le croquis Arduino : P11 est aussi la broche du bouton B ; le rapport cyclique est arrondi à un pourcentage entier (`pulse_width_percent(int(duty))`), ce qui ne laisse que 6 positions et place le centre à 1,4 ms.

**Programme** : [basic/PWM/Servo_Sweep](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/basic/PWM/Servo_Sweep).

**En Arduino** : [Balayage d'un servomoteur](../../arduino/activites/led-et-servomoteur#pwm-servo-sweep).
