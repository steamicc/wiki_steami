---
title: Timers et interruptions
sidebar_position: 2
description: "Lancer une action à intervalle régulier ou dès qu'une broche change."
---

import TOCInline from '@theme/TOCInline';
import outils from '@site/outils-arduino.json';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Timers et interruptions

![Un métronome bat la mesure ; à chaque battement un personnage frappe un triangle pendant qu'un autre lit](/img/software/explorer/timers-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Un timer appelle une fonction à intervalle régulier ; une interruption de broche l'appelle quand le niveau d'une broche change. En Arduino, cette fonction, le **callback**, s'exécute toujours dans l'interruption, comme un callback `hard=True` en MicroPython : elle suit des règles particulières (voir [Les règles des callbacks](#les-règles-des-callbacks)).

## `HardwareTimer` : timer matériel

En MicroPython, `machine.Timer` est un timer logiciel. Le cœur STM32duino donne directement accès aux timers matériels du microcontrôleur, avec la classe `HardwareTimer` (<a href={`https://github.com/stm32duino/Arduino_Core_STM32/blob/${outils.stm32duino}/libraries/SrcWrapper/inc/HardwareTimer.h`}>HardwareTimer.h</a>) :

- `timer.setup(TIM2)` choisit le timer ;
- `setOverflow(4, HERTZ_FORMAT)` règle le nombre d'appels par seconde, `setOverflow(250000, MICROSEC_FORMAT)` la période en microsecondes ;
- `attachInterrupt(f)` donne le callback, appelé à chaque fin de période ;
- `resume()` lance le timer, `pause()` l'arrête.

Le choix du timer compte : un timer déjà utilisé reçoit de nouveaux réglages, et la fonction qui s'en servait ne marche plus. Sur la carte, `tone()` utilise TIM17 et la bibliothèque `Servo` TIM16, et `analogWrite()` le timer relié à la broche : TIM1 ou TIM2 pour les broches du connecteur, TIM16 pour P10. TIM2 ne sert qu'au PWM de P1, P3 et P8 : ce croquis le prend.

```cpp file=.external/arduino-steami-sample/examples/avance/timer/timer.ino

```

<EssayerExemple id="avance/timer" source="sample" />

### Essayer le timer

[![Pendant les 3 secondes du programme, le timer appelle la fonction toutes les 250 ms, onze fois ; le douzième appel tombe au moment de l'arrêt](/img/diagrams/avance-timers.svg)](pathname:///img/diagrams/avance-timers.svg)

1. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : une ligne s'écrit toutes les 250 ms, de `Tic à 250 ms` à `Tic à 2750 ms` sur la V1c de l'essai.
2. Au bout de 3 secondes, le croquis arrête le timer et écrit `Appels du callback : 11`. Le douzième appel tomberait à 3 000 ms, au moment de l'arrêt.
3. Remplacer `setOverflow(4, HERTZ_FORMAT)` par `setOverflow(10, HERTZ_FORMAT)`, puis téléverser : les lignes s'écrivent toutes les 100 ms, et le nombre d'appels approche de 30.

### Comment ça marche

Le callback ne fait que compter et lever le drapeau `tic` ; `loop()` voit le drapeau et écrit la ligne. Le timer tourne de lui-même, quoi que fasse `loop()`, jusqu'à `pause()`.

`millis()`, `micros()` et `delay()` ne prennent aucun de ces timers : ils comptent avec l'interruption système de 1 ms (SysTick), propre au processeur.

## `attachInterrupt` : interruption sur une broche

`attachInterrupt(digitalPinToInterrupt(P0), f, FALLING)` appelle `f()` à chaque front descendant de la broche (passage à 0) ; `RISING` donne les fronts montants, `CHANGE` les deux. `detachInterrupt(digitalPinToInterrupt(P0))` retire l'interruption. La broche garde le réglage de `pinMode()`, résistance de tirage comprise. Câblage : un fil à pince crocodile sur P0, à toucher au pad GND.

```cpp file=.external/arduino-steami-sample/examples/avance/interruption/interruption.ino

```

<EssayerExemple id="avance/interruption" source="sample" />

### Essayer l'interruption

[![Un seul contact : le niveau rebondit entre 1 et 0 pendant quelques millisecondes, puis reste à 0 ; trois fronts descendants, donc trois appels](/img/diagrams/avance-timers-rebonds.svg)](pathname:///img/diagrams/avance-timers-rebonds.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), accrocher un fil à pince crocodile à l'anneau P0. Laisser l'autre bout en l'air, puis brancher la carte.
2. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : il écrit `Relier P0 à GND, plusieurs fois, pendant 10 secondes`.
3. Toucher l'anneau GND avec le bout libre du fil, plusieurs fois : une ligne `Fronts :` s'écrit à chaque changement. Un seul contact compte souvent plusieurs fois : il rebondit pendant quelques millisecondes, et chaque rebond est un front (comptage avec le fil à confirmer).
4. À la fin des 10 secondes, le total s'écrit après `Fronts descendants :`. Sans toucher GND, il vaut 0 (essai sur une V1c). Appuyer sur Reset pour recommencer.

Pour compter des contacts, ignorer dans le callback les fronts qui suivent le précédent de moins de 20 ms environ (`millis()` se lit dans un callback).

### Les lignes d'interruption

Les interruptions de broche passent par les lignes EXTI du microcontrôleur : une ligne par **numéro** de broche, partagée entre les ports. Deux broches de même numéro ne peuvent pas avoir chacune une interruption : avec le cœur STM32duino, le second `attachInterrupt()` remplace le premier, sans message. Sur la carte, cela concerne :

| Ligne | Broches                                                                           |
| ----- | --------------------------------------------------------------------------------- |
| 0     | `MENU_BUTTON` (PA0) et `INT_EXPANDER` (PB0, interruption de l'extenseur du D-PAD) |
| 2     | P3 (PA2) et P9 (PC2)                                                              |
| 4     | P0 (PC4), P4 (PA4) et P16 (PE4)                                                   |
| 5     | P1 (PA5) et P2 (PC5)                                                              |
| 6     | P10 (PA6) et P12 (PC6)                                                            |
| 7     | `A_BUTTON` (PA7), qui est aussi la broche P5 du connecteur                        |
| 8     | `B_BUTTON` (PA8), qui est aussi la broche P11 du connecteur                       |
| 13    | P13 (PB13) et `INT_ACC` (PC13, interruption de l'accéléromètre)                   |
| 15    | P8 (PA15) et P15 (PB15)                                                           |

`SteamiButtons` met déjà ses propres interruptions sur A, B et MENU, sur les deux fronts (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)) : dans un croquis qui l'utilise, ne pas appeler `attachInterrupt()` sur ces boutons, ni sur P5 et P11, car le nouvel appel remplacerait leur interruption et `SteamiButtons` ne verrait plus les appuis.

## Les règles des callbacks

En Arduino, tout callback, de timer ou de broche, s'exécute dans l'interruption, sans délai : il n'y a ni file d'attente ni `micropython.schedule()`. `loop()` est arrêtée pendant ce temps. D'où ces règles :

- **rester court** : compter, lever un drapeau, noter l'heure avec `millis()`, et laisser le reste à `loop()`, qui lit le drapeau, comme dans le croquis du timer ;
- **déclarer `volatile`** toute variable partagée entre le callback et `loop()`. Sans `volatile`, le compilateur peut garder la valeur dans un registre du processeur, et `loop()` ne voit jamais le changement ;
- **pas de `Serial.print()`, de `delay()`, de `String`, de `new`, ni d'échange sur le bus I²C** (capteurs, écran) dans un callback : ces fonctions peuvent attendre une autre interruption, bloquée tant que le callback n'est pas fini, ou être déjà en cours dans `loop()` au moment où le callback l'interrompt.

Une variable partagée peut changer entre deux lectures. Pour lire plusieurs valeurs ensemble sans être interrompu, encadrer la lecture par `noInterrupts()` et `interrupts()`, le plus brièvement possible :

```cpp
noInterrupts();               // plus aucun callback ne s'exécute
uint32_t n = fronts;          // deux valeurs lues ensemble
uint32_t t = dernierFront;
interrupts();                 // les callbacks reprennent
```

Les interruptions n'ont pas toutes la même priorité : celles des broches passent avant celles des timers, et peuvent interrompre un callback de timer.
