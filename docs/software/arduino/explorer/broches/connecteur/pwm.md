---
title: Sortie PWM
sidebar_position: 4
description: 'Faire varier une luminosité ou une vitesse.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Sortie PWM

![Un personnage pousse un curseur ; cinq ampoules brillent de plus en plus fort](/img/software/explorer/broches-pwm-banniere.webp)

Ce croquis fait s'allumer puis s'éteindre peu à peu, trois fois, une LED branchée sur P10.

`analogWrite()` produit un signal carré dont le rapport cyclique se règle : de quoi faire varier la luminosité d'une LED. `analogWriteResolution(16)` donne une valeur de 0 à 65535, comme `duty_u16()` en MicroPython, et `analogWriteFrequency(1000)` règle la fréquence à 1000 Hz ; la fréquence réellement obtenue est à confirmer. Seules les broches reliées à un canal de timer du microcontrôleur donnent un PWM, dont P10. P10 est la seule broche du connecteur sur le timer TIM16 : son PWM est indépendant du buzzer.

```cpp file=.external/arduino-steami-sample/examples/io/pwm/pwm.ino

```

<EssayerExemple id="io/pwm" source="sample" />

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P10 et GND, patte longue du côté de P10 ; plus P10 reste longtemps à 3,3 V à chaque période (25, 50 puis 75 % du temps), plus la LED éclaire](/img/diagrams/broches-pwm.svg)](pathname:///img/diagrams/broches-pwm.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P10, avec un adaptateur pour connecteur edge. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le croquis : le moniteur série écrit `La LED de P10 s'allume et s'éteint peu à peu`. La LED le fait 3 fois, puis reste éteinte, et `Fin` s'écrit. Chaque montée et chaque descente dure environ une demi-seconde.
3. Remplacer les deux `delay(30)` par `delay(100)`, puis téléverser de nouveau : la lumière monte et descend plus lentement.

## Comment ça marche

Pour un servomoteur, utiliser la bibliothèque `Servo` du cœur STM32duino. Elle prend aussi TIM16 : ne pas utiliser `analogWrite(P10)` dans un croquis qui pilote un servomoteur.

Le branchement et un programme complet sont dans [Animer un servomoteur](/docs/software/arduino/apprendre/montages/servomoteur).
