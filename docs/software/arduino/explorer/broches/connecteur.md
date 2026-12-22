---
title: Broches du connecteur edge
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

<TOCInline toc={toc} />

Le connecteur edge, au format micro:bit, expose les broches `P0` à `P16` du microcontrôleur, plus P19 et P20 (bus I²C externe). Elles se pilotent par leur nom, `P0`, avec les fonctions habituelles d'Arduino. Leur rôle et la broche du STM32WB55 qui correspond à chacune sont donnés dans [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector). Les anneaux de P0, P1, P2, 3V3 et GND acceptent une pince crocodile ; les autres broches demandent un adaptateur pour connecteur edge.

Quelques broches sont déjà utilisées sur la carte :

- **P5 et P11** sont les broches des boutons A et B (PA7 et PA8), avec leurs résistances de tirage sur la carte : un appui sur le bouton met la broche à 0. Ne pas les utiliser en sortie, ni dans un programme qui utilise `SteamiButtons`.
- **P13, P14 et P15** portent le bus SPI externe, **P19 et P20** le bus I²C externe : voir [Broches et bus](/docs/software/arduino/explorer/broches).

## Sortie numérique

`pinMode(P0, OUTPUT)` met la broche en sortie : `digitalWrite(P0, HIGH)` la met à 3,3 V, `digitalWrite(P0, LOW)` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```cpp file=.external/arduino-steami-sample/examples/io/sortie-numerique/sortie-numerique.ino

```

<EssayerExemple id="io/sortie-numerique" source="sample" />

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).

## Entrée numérique

`pinMode(P1, INPUT_PULLUP)` met la broche en entrée avec la résistance de tirage interne : elle lit `HIGH` en l'air et `LOW` reliée à la masse. `INPUT_PULLDOWN` fait l'inverse, et `INPUT` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```cpp file=.external/arduino-steami-sample/examples/io/entree-numerique/entree-numerique.ino

```

<EssayerExemple id="io/entree-numerique" source="sample" />

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`attachInterrupt()`, voir [Timers et interruptions](/docs/software/arduino/explorer/avance/timers#attachinterrupt--interruption-sur-une-broche)).

## Entrée analogique

`analogRead()` mesure la tension d'une broche analogique : P0 à P4 et P10. Par défaut, elle donne un nombre sur 10 bits (0 à 1023) ; `analogReadResolution(16)` le donne sur 16 bits, comme `read_u16()` en MicroPython, de 0 (0 V) vers 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). La valeur maximale réellement lue est à confirmer. Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```cpp file=.external/arduino-steami-sample/examples/io/entree-analogique/entree-analogique.ino

```

<EssayerExemple id="io/entree-analogique" source="sample" />

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche du maximum.

## Sortie PWM

`analogWrite()` produit un signal carré dont le rapport cyclique se règle : de quoi faire varier la luminosité d'une LED. `analogWriteResolution(16)` donne une valeur de 0 à 65535, comme `duty_u16()` en MicroPython, et `analogWriteFrequency(1000)` règle la fréquence à 1000 Hz ; la fréquence réellement obtenue est à confirmer. Seules les broches reliées à un canal de timer du microcontrôleur donnent un PWM, dont P10. P10 est la seule broche du connecteur sur le timer TIM16 : son PWM est indépendant du buzzer. Câblage : une LED en série avec une résistance de 220 Ω, entre P10 (anode) et GND (cathode), avec un adaptateur pour connecteur edge.

```cpp file=.external/arduino-steami-sample/examples/io/pwm/pwm.ino

```

<EssayerExemple id="io/pwm" source="sample" />

Pour un servomoteur, utiliser la bibliothèque `Servo` du cœur STM32duino. Elle prend aussi TIM16 : ne pas utiliser `analogWrite(P10)` dans un croquis qui pilote un servomoteur.
