---
title: Broches du connecteur edge
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore deinit -->

<TOCInline toc={toc} />

Le connecteur edge, au format micro:bit, expose les broches `P0` à `P16` du microcontrôleur, plus P19 et P20 (bus I²C externe). Elles se pilotent avec le module `machine` de MicroPython, par leur nom : `Pin("P0")`. Leur rôle et la broche du STM32WB55 qui correspond à chacune sont donnés dans [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector). Les anneaux de P0, P1, P2, 3V3 et GND acceptent une pince crocodile ; les autres broches demandent un adaptateur pour connecteur edge.

Quelques broches sont déjà utilisées sur la carte :

- **P5 et P11** sont les broches des boutons A et B (PA7 et PA8), avec leurs résistances de tirage sur la carte : un appui sur le bouton met la broche à 0. Ne pas les utiliser en sortie, ni dans un programme qui utilise `Buttons`.
- **P13, P14 et P15** portent le bus SPI externe, **P19 et P20** le bus I²C externe : voir [Broches et bus](/docs/software/micropython/explorer/broches).

## Sortie numérique

`Pin("P0", Pin.OUT)` met la broche en sortie : `value(1)` ou `on()` la met à 3,3 V, `value(0)` ou `off()` à 0 V. Câblage : une LED en série avec une résistance de 220 Ω, entre P0 (anode) et GND (cathode).

```python file=.external/micropython-steami-sample/examples/io/sortie-numerique/main.py

```

**Dossier** : <LienSample id="io/sortie-numerique" />.

Une broche du microcontrôleur fournit au plus quelques milliampères : une LED avec sa résistance, oui ; un moteur ou un relais, non (passer par un transistor ou une carte de puissance).

## Entrée numérique

`Pin("P1", Pin.IN, Pin.PULL_UP)` met la broche en entrée avec la résistance de tirage interne : elle lit 1 en l'air et 0 reliée à la masse. `Pin.PULL_DOWN` fait l'inverse, et `Pin.IN` seul la laisse flotter. Câblage : un fil à pince crocodile sur P1, à toucher au pad GND.

```python file=.external/micropython-steami-sample/examples/io/entree-numerique/main.py

```

**Dossier** : <LienSample id="io/entree-numerique" />.

Pour réagir à un changement sans lire la broche en boucle, utiliser une interruption (`Pin.irq()`, voir [Timers et interruptions](/docs/software/micropython/explorer/avance/timers#pinirq--interruption-sur-une-broche)).

## Entrée analogique

`machine.ADC` mesure la tension d'une broche analogique : P0 à P4 et P10. `read_u16()` donne un nombre de 0 (0 V) à 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```python file=.external/micropython-steami-sample/examples/io/entree-analogique/main.py

```

**Dossier** : <LienSample id="io/entree-analogique" />.

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche de 65535.

## Sortie PWM

`machine.PWM` produit un signal carré dont la fréquence (`freq`, en hertz) et le rapport cyclique (`duty_u16`, de 0 à 65535) se règlent : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur. Le firmware choisit le canal de timer d'après la broche ([machine_pwm.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_pwm.c) et le [tableau des fonctions des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/stm32wb55_af.csv)) :

| Broche | Canal de timer | Remarque                                                  |
| ------ | -------------- | --------------------------------------------------------- |
| P10    | TIM16, canal 1 | Timer pour elle seule : la broche à choisir en premier    |
| P7     | TIM1, canal 2  | Même timer que le buzzer : pas de `tone()` pendant le PWM |
| P11    | TIM1, canal 1  | Bouton B, et même timer que le buzzer                     |
| P5     | TIM17, canal 1 | Bouton A                                                  |
| P1, P8 | TIM2, canal 1  | Même canal : les deux broches donnent le même signal      |
| P3     | TIM2, canal 3  | Même timer que P1 et P8 : même fréquence                  |

Les autres broches du connecteur n'ont pas de canal de timer : `PWM(Pin("P0"))` lève `ValueError`. Câblage : une LED en série avec une résistance de 220 Ω, entre P10 (anode) et GND (cathode), avec un adaptateur pour connecteur edge.

```python file=.external/micropython-steami-sample/examples/io/pwm/main.py

```

**Dossier** : <LienSample id="io/pwm" />.

`deinit()` arrête le signal et libère le canal. Pour un servomoteur, régler `freq=50` et une impulsion de 1 à 2 ms avec `duty_ns()` (en nanosecondes : `led.duty_ns(1500000)` pour 1,5 ms).
