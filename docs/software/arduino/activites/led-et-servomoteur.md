---
title: LED et servomoteur
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

LED et servomoteur

Trois petits programmes sans bibliothèque de capteur : les LED de la carte et un servomoteur branché sur le connecteur edge.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Allumer les LED une fois {#led-basic-toggle}

Le croquis allume les trois LED de la carte l'une après l'autre, une seule fois : bleue, rouge puis verte, une demi-seconde chacune. Tout se passe dans `setup()`, et `loop()` ne fait rien : le bouton RESET relance la séquence. Le croquis [Clignoter une LED](../premiers-programmes) fait la même chose en boucle.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED bleue, rouge et verte s'allument chacune une demi-seconde, puis tout reste éteint. Rien ne s'affiche à l'écran ni dans le moniteur série.

Les LED se désignent toujours par leur nom, `LED_RED`, `LED_GREEN` et `LED_BLUE` : en MicroPython, `pyb.LED(1)` est la rouge, alors qu'en Arduino `LED1` est la bleue.

**En MicroPython** : [led/basic_toggle](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/basic_toggle).

```cpp file=.external/arduino-steami-sample/examples/activites/led-basic-toggle/led-basic-toggle.ino

```

<EssayerExemple id="activites/led-basic-toggle" source="sample" />

## Faire clignoter les LED {#led-blink}

Le croquis fait clignoter en boucle chaque LED seule (rouge, verte, bleue), puis chaque paire (rouge et verte, rouge et bleue, verte et bleue), puis les trois ensemble. Chaque étape dure une seconde : une demi-seconde allumée, une demi-seconde éteinte.

**Matériel** : une carte, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche « LED Allumée(s) » et, au centre, la ou les couleurs allumées (« - LED Rouge »…, puis « Toutes les LEDs »). Le texte est centré ligne par ligne et passe à la ligne entre deux mots quand il est trop large. Sur une V1a ou une V1b, « Allumée » s'affiche sans accent.

**En MicroPython** : [led/blink](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/led/blink).

```cpp file=.external/arduino-steami-sample/examples/activites/led-blink/led-blink.ino

```

<EssayerExemple id="activites/led-blink" source="sample" />

## Balayage d'un servomoteur {#pwm-servo-sweep}

Le croquis balaie un servomoteur de −90° à +90° par pas de 10°, revient à −90°, puis le ramène au centre (0°). Un servomoteur standard attend une impulsion toutes les 20 ms (50 Hz) : 1 ms pour −90°, 1,5 ms pour 0° et 2 ms pour +90°. La bibliothèque `Servo`, livrée avec le cœur STM32duino, produit ces impulsions sur n'importe quelle broche numérique. Le test tourne une fois ; le bouton RESET le relance.

**Matériel** : une carte (V1a, V1b ou V1c), un servomoteur et une alimentation 5 V externe pour le servomoteur. Signal sur P0 ; la masse du servomoteur et celle de l'alimentation sont reliées au GND de la carte. L'en-tête du croquis parle d'un +5V que la carte n'a pas sur ce connecteur : le [connecteur edge](/docs/hardware/pin-mapping/edge-connector) ne fournit que du 3,3 V (3V3), trop peu pour la plupart des servomoteurs.

**Ce qu'on observe** : le servomoteur tourne d'un bout à l'autre, revient, puis se centre. Le moniteur série donne chaque angle et son rapport cyclique (`Angle:  -90° (duty: 5.0%)`), puis `✓ Test réussi!` et `Test terminé`.

Écarts avec le programme MicroPython : le signal sort sur P0 et non sur P11, qui est aussi la broche du bouton B ; l'impulsion est réglée à la microseconde, alors que le programme MicroPython arrondit le rapport cyclique à un pourcentage entier, ce qui ne laisse que 6 positions et place le centre à 1,4 ms ; la bibliothèque `Servo` n'a pas besoin de la recherche d'un timer et d'un canal PWM pour la broche.

**En MicroPython** : [basic/PWM/Servo_Sweep](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/basic/PWM/Servo_Sweep).

```cpp file=.external/arduino-steami-sample/examples/activites/pwm-servo-sweep/pwm-servo-sweep.ino

```

<EssayerExemple id="activites/pwm-servo-sweep" source="sample" />
