---
title: Sortie PWM
sidebar_position: 4
description: 'Faire varier une luminosité ou une vitesse.'
---

<!-- cspell:ignore activites projets deinit -->

# Sortie PWM

![Un personnage pousse un curseur ; cinq ampoules brillent de plus en plus fort](/img/software/explorer/broches-pwm-banniere.webp)

Ce programme fait s'allumer puis s'éteindre peu à peu, trois fois, une LED branchée sur P10.

`machine.PWM` produit un signal carré dont la fréquence (`freq`, en hertz) et le rapport cyclique (`duty_u16`, de 0 à 65535) se règlent : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur. Le firmware choisit le canal de timer d'après la broche ([machine_pwm.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_pwm.c) et le [tableau des fonctions des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/stm32wb55_af.csv)) :

| Broche | Canal de timer | Remarque                                                  |
| ------ | -------------- | --------------------------------------------------------- |
| P10    | TIM16, canal 1 | Timer pour elle seule : la broche à choisir en premier    |
| P7     | TIM1, canal 2  | Même timer que le buzzer : pas de `tone()` pendant le PWM |
| P11    | TIM1, canal 1  | Bouton B, et même timer que le buzzer                     |
| P5     | TIM17, canal 1 | Bouton A                                                  |
| P1, P8 | TIM2, canal 1  | Même canal : les deux broches donnent le même signal      |
| P3     | TIM2, canal 3  | Même timer que P1 et P8 : même fréquence                  |

Les autres broches du connecteur n'ont pas de canal de timer : `PWM(Pin("P0"))` lève `ValueError`.

```python file=.external/micropython-steami-sample/examples/io/pwm/main.py

```

**Dossier** : <LienSample id="io/pwm" />.

## Essayer

[![Une LED et une résistance de 220 Ω en série entre P10 et GND, patte longue du côté de P10 ; plus P10 reste longtemps à 3,3 V à chaque période (25, 50 puis 75 % du temps), plus la LED éclaire](/img/diagrams/broches-pwm.svg)](pathname:///img/diagrams/broches-pwm.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), relier la patte **longue** de la LED (anode) à P10, avec un adaptateur pour connecteur edge. Placer une résistance de 220 Ω entre la patte **courte** (cathode) et GND.
2. Vérifier le montage, brancher la carte, puis lancer le programme : la LED s'allume puis s'éteint peu à peu, 3 fois, puis reste éteinte. Chaque montée et chaque descente dure environ une demi-seconde.
3. Remplacer les deux `sleep_ms(30)` par `sleep_ms(100)`, puis relancer : la lumière monte et descend plus lentement.

## Comment ça marche

`deinit()` arrête le signal et libère le canal. Pour un servomoteur, régler `freq=50` et une impulsion de 1 à 2 ms avec `duty_ns()` (en nanosecondes : `led.duty_ns(1500000)` pour 1,5 ms).

Le plus simple reste le module Jacdac Servo, qui fabrique lui-même ce signal : voir [Animer un servomoteur](/docs/software/micropython/apprendre/montages/servomoteur).
