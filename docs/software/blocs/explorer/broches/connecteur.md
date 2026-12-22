---
title: Broches du connecteur edge
sidebar_position: 1
description: Lire et écrire les broches du connecteur edge de la carte STeaMi avec les blocs, en numérique, en analogique et en PWM.
---

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

Les blocs de **Entrées/Sorties › Broches** lisent et écrivent les broches du connecteur, pour un montage branché sur la carte.

## Sortie numérique

**écrire l'état … sur la broche numérique …**, avec le bloc **HAUT (1)**, met la broche à 3,3 V ; avec **BAS (0)**, à 0 V.

## Entrée numérique

**état de la broche numérique …** vaut 1 ou 0 selon la tension sur la broche. Pour un bouton branché entre la broche et GND, **lire l'état de la broche … avec résistance de tirage** (P0 à P7, dans **Entrées/Sorties › STeaMi**) tire la broche vers le haut : elle vaut 1 au repos et 0 quand le bouton est appuyé. **lire l'impulsion (μs) de l'état … sur la broche …** mesure la durée d'une impulsion.

## Donner un nom à une broche

Quand un programme utilise une broche à plusieurs endroits, la ranger dans une variable au démarrage : le nom dit à quoi elle sert, et le numéro n'est écrit qu'une fois. Ces blocs sont dans **Entrées/Sorties › STeaMi**, groupe **Broches** :

| Bloc                                                   | Ce qu'il fait                                                           |
| ------------------------------------------------------ | ----------------------------------------------------------------------- |
| **affecter à** `led` **la valeur broche P0 en sortie** | range la broche dans la variable `led` ; à placer dans **Au démarrage** |
| **allumer la broche …**, **éteindre la broche …**      | met la sortie à 1 ou à 0                                                |
| **mettre la broche … à …**                             | met la sortie à la valeur donnée, 0 ou 1                                |
| **niveau de la broche …**                              | donne l'état de la broche, 0 ou 1                                       |

Exemple : une LED branchée sur P0, en série avec une résistance de 220 ohms, vers GND, clignote.

<img src="/img/software/blocs/io-broche-variable.webp" alt="Programme en blocs : au démarrage, affecter à led la valeur broche P0 en sortie ; répéter indéfiniment, allumer la broche led, attendre 500 millisecondes, éteindre la broche led, attendre 500 millisecondes" width="420" />

Le même programme en MicroPython, à ouvrir en blocs avec **Ouvrir dans Vittascience** :

```python run
from machine import Pin
import utime

led = Pin('P0', Pin.OUT)

while True:
    led.on()
    utime.sleep_ms(500)
    led.off()
    utime.sleep_ms(500)
```

Pour une entrée, choisir un autre mode à la place de **sortie** dans le bloc **broche**, puis lire **niveau de la broche**.

## Entrée analogique

**lire la broche analogique …** donne une valeur de 0 à 4095, et **convertir … sur 12 bits en tension** la change en volts (le choix **16** bits sert aux valeurs de 0 à 65535) :

<Blocs sample="io/entree-analogique" alt="Programme en blocs : répéter indéfiniment, écrire dans la console convertir lire la broche analogique P0 sur 12 bits en tension, attendre 1 seconde" />

Une broche qui n'est reliée à rien donne une valeur qui flotte, autour de 1 V sur la carte d'essai.

## Sortie PWM

Trois blocs produisent un signal carré sur les broches P7, P10 et P11 : de quoi faire varier la luminosité d'une LED ou piloter un servomoteur.

| Bloc                                                              | Ce qu'il fait                                                  |
| ----------------------------------------------------------------- | -------------------------------------------------------------- |
| **appliquer un signal carré de fréquence … (Hz) sur la broche …** | règle la fréquence du signal, avec un rapport cyclique de 50 % |
| **écrire le rapport cyclique … % sur la broche PWM …**            | règle la part du temps où la broche est à 1, de 0 à 100 %      |
| **arrêter le signal PWM de la broche …**                          | coupe le signal : la broche reste à 0                          |

Le signal part à 100 Hz. Une valeur hors de la plage 0 à 100 est ramenée à 0 ou 100 %.

Ce programme allume puis éteint peu à peu, 3 fois, une LED branchée sur P10 (en série avec une résistance de 220 ohms, vers GND), par pas de 6,25 %, puis l'éteint :

<Blocs sample="io/pwm" alt="Programme en blocs : au démarrage, répéter 3 fois : compter avec niveau de 0 à 16 par pas de 1, écrire le rapport cyclique niveau × 6.25 % sur la broche PWM P10 et attendre 30 millisecondes, puis compter avec niveau de 16 à 0 par pas de -1, mêmes blocs ; enfin arrêter le signal PWM de la broche P10" />

Le buzzer utilise le même timer que P7 et P11 : ne pas jouer de son pendant un signal sur ces broches. Le détail est dans [Sortie PWM](/docs/software/micropython/explorer/broches/connecteur#sortie-pwm).

**Entrées/Sorties › Entrées externes** et **Actionneurs** lisent des modules Grove (bouton, potentiomètre, joystick) et commandent un servomoteur ou un relais branchés sur ces broches.
