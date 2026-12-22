---
title: Sortie PWM
sidebar_position: 4
description: 'Faire varier une luminosité ou une vitesse.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Sortie PWM

Ce croquis fait s'allumer puis s'éteindre peu à peu, trois fois, une LED branchée sur P10.

`analogWrite()` produit un signal carré dont le rapport cyclique se règle : de quoi faire varier la luminosité d'une LED. `analogWriteResolution(16)` donne une valeur de 0 à 65535, comme `duty_u16()` en MicroPython, et `analogWriteFrequency(1000)` règle la fréquence à 1000 Hz ; la fréquence réellement obtenue est à confirmer. Seules les broches reliées à un canal de timer du microcontrôleur donnent un PWM, dont P10. P10 est la seule broche du connecteur sur le timer TIM16 : son PWM est indépendant du buzzer. Câblage : une LED en série avec une résistance de 220 Ω, entre P10 (anode) et GND (cathode), avec un adaptateur pour connecteur edge.

```cpp file=.external/arduino-steami-sample/examples/io/pwm/pwm.ino

```

<EssayerExemple id="io/pwm" source="sample" />

Pour un servomoteur, utiliser la bibliothèque `Servo` du cœur STM32duino. Elle prend aussi TIM16 : ne pas utiliser `analogWrite(P10)` dans un croquis qui pilote un servomoteur.

Le branchement et un programme complet sont dans [Animer un servomoteur](/docs/software/arduino/apprendre/montages/servomoteur).
