---
title: Timers et interruptions
sidebar_position: 2
description: "Lancer une action à intervalle régulier ou dès qu'une broche change."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore deinit etat -->

# Timers et interruptions

![Un métronome bat la mesure ; à chaque battement un personnage frappe un triangle pendant qu'un autre lit](/img/software/explorer/timers-banniere.webp)

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

Un timer appelle une fonction à intervalle régulier ; une interruption de broche l'appelle quand le niveau d'une broche change. Dans les deux cas, la fonction appelée, le **callback**, interrompt le programme principal : elle suit des règles particulières (voir [Les règles des callbacks](#les-règles-des-callbacks)).

## `machine.Timer`

Sur la carte, `machine.Timer` est un timer logiciel ([machine_timer.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/extmod/machine_timer.c)), cadencé par l'interruption système de 1 ms :

- `Timer(period=250, callback=f)` appelle `f(timer)` toutes les 250 ms (`mode=Timer.PERIODIC`, par défaut) ; `mode=Timer.ONE_SHOT` l'appelle une seule fois ; `freq=4` donne la fréquence en hertz au lieu de la période ;
- la résolution est la milliseconde : une période plus courte est ramenée à 1 ms ;
- le seul identifiant accepté est `-1`, celui par défaut : `Timer(0)` lève `ValueError` ;
- `timer.deinit()` arrête le timer ; `timer.init(...)` le relance avec d'autres réglages ;
- `hard=False` (par défaut) : le callback est mis en file d'attente puis exécuté par l'interpréteur ; `hard=True` : il est exécuté dans l'interruption elle-même.

```python file=.external/micropython-steami-sample/examples/avance/timer/main.py

```

**Dossier** : <LienSample id="avance/timer" />.

### Essayer le timer

[![Pendant les 3 secondes du programme, le timer appelle la fonction toutes les 250 ms, onze fois ; le douzième appel tombe au moment de l'arrêt](/img/diagrams/avance-timers.svg)](pathname:///img/diagrams/avance-timers.svg)

1. Lancer le programme : la LED verte clignote, 250 ms allumée, 250 ms éteinte, pendant que le programme principal attend dans `sleep(3)`.
2. Au bout de 3 secondes, la LED s'éteint et la console écrit `Appels du callback :` suivi du nombre d'appels, environ 12.
3. Remplacer `period=250` par `period=100`, puis relancer : la LED clignote plus vite et le nombre d'appels monte vers 30.

### Arrêter un timer

Le bloc `try` … `finally` arrête le timer même si le programme est interrompu par Ctrl-C : sans lui, un timer continue de tourner après un Ctrl-C, jusqu'au redémarrage logiciel suivant (Ctrl-D, ou **Arrêter** sur le wiki).

Les timers matériels du microcontrôleur servent à d'autres usages : le buzzer de la carte, par exemple, est piloté en PWM par le timer 1 (voir [buzzer.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/buzzer.py)).

## `Pin.irq` : interruption sur une broche

`Pin.irq(handler, trigger, hard=False)` appelle `handler(pin)` à chaque front de la broche : `Pin.IRQ_FALLING` (passage à 0), `Pin.IRQ_RISING` (passage à 1), ou les deux, par défaut. Les boutons A, B et Menu sont reliés directement au microcontrôleur (voir [Boutons](/docs/hardware/main-components/buttons-audio)), avec les mêmes broches sur les trois releases ; ils sont actifs à l'état bas : l'appui donne un front descendant.

```python file=.external/micropython-steami-sample/examples/avance/interruption/main.py

```

**Dossier** : <LienSample id="avance/interruption" />.

### Essayer l'interruption

[![Un seul contact : le niveau rebondit entre 1 et 0 pendant quelques millisecondes, puis reste à 0 ; trois fronts descendants, donc trois appels](/img/diagrams/avance-timers-rebonds.svg)](pathname:///img/diagrams/avance-timers-rebonds.svg)

1. Lancer le programme : la console écrit `Appuyer sur A pendant 10 secondes`.
2. Appuyer dix fois sur le bouton A, en comptant les appuis. Rien ne s'affiche pendant ce temps.
3. À la fin des 10 secondes, la console écrit `Fronts descendants :` suivi du total : 10, ou un peu plus. Le contact du bouton rebondit pendant quelques millisecondes, et chaque rebond est un front.

Pour compter les appuis, ignorer les fronts qui suivent le précédent de moins de 20 ms environ (`time.ticks_ms()` et `time.ticks_diff()`).

### Les lignes d'interruption

Les interruptions de broche passent par les lignes EXTI du microcontrôleur : une ligne par **numéro** de broche, partagée entre les ports. Deux broches de même numéro ne peuvent pas avoir chacune une interruption : la seconde lève `OSError` (`IRQ resource already taken by Pin(...)`). Sur le connecteur, plusieurs broches partagent une ligne : P3 et P9 la ligne 2, P0, P4 et P16 la ligne 4, P1 et P2 la ligne 5, P10 et P12 la ligne 6, P8 et P15 la ligne 15. Les boutons de la carte occupent aussi des lignes :

| Ligne | Broches                                                               |
| ----- | --------------------------------------------------------------------- |
| 0     | `MENU_BUTTON` (PA0) et `INT_EXPANDER` (PB0, interruption des flèches) |
| 7     | `A_BUTTON` (PA7), qui est aussi la broche `P5` du connecteur          |
| 8     | `B_BUTTON` (PA8), qui est aussi la broche `P11` du connecteur         |

Les flèches ne sont pas reliées au microcontrôleur : elles passent par l'expandeur MCP23009E, qui signale un changement sur `INT_EXPANDER` (voir le [pilote mcp23009e](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e)). Une interruption sur cette broche prend donc la ligne 0, celle du bouton Menu.

## Les règles des callbacks

Un callback **logiciel** (`hard=False`, le réglage par défaut) n'est pas exécuté dans l'interruption : celle-ci le met dans une file d'attente, et l'interpréteur l'exécute entre deux instructions Python du programme principal. Il peut donc créer des objets, afficher avec `print()`, utiliser le bus I²C. En contrepartie :

- il peut être retardé, le temps que l'instruction en cours se termine (une écriture longue sur l'écran, par exemple) ;
- la file a 8 places : si elle est pleine, l'appel est perdu ;
- une exception levée par le callback est affichée sur la console, et le timer ou l'interruption continue ;
- `deinit()` ne retire pas un appel déjà mis dans la file : il sera quand même exécuté. Le buzzer de `steami` en tient compte : la fonction qui coupe un son vérifie qu'elle correspond bien au son en cours, pour qu'un arrêt en retard ne coupe pas un son plus récent ([buzzer.py](https://github.com/steamicc/micropython-steami-lib/blob/main/lib/steami/steami/buzzer.py), PR [#506](https://github.com/steamicc/micropython-steami-lib/pull/506)).

Un callback **matériel** (`hard=True`) est exécuté dans l'interruption, sans délai. Le firmware y verrouille le ramasse-miettes ([extint.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/extint.c), [mpirq.c](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/shared/runtime/mpirq.c)) :

- **aucune création d'objet** : pas de liste qui grandit, pas de chaîne construite, pas de calcul avec des `float`, pas de `print()` d'une valeur calculée. Écrire dans une variable globale ou dans une case d'un tableau créé à l'avance, avec des entiers ;
- rester court : le programme principal est arrêté pendant ce temps ;
- une exception **désactive** le callback : l'interruption de broche n'est plus appelée, un timer périodique s'arrête. Pour voir le détail de l'erreur, réserver d'abord un tampon avec `micropython.alloc_emergency_exception_buf(100)` ;
- pour faire le reste du travail hors de l'interruption, le confier à `micropython.schedule(fonction, argument)` : `fonction(argument)` est exécutée ensuite comme un callback logiciel. Si la file est pleine, `schedule()` lève `RuntimeError`, ce qui désactive aussi le callback.

```python run
from time import sleep, ticks_ms

import micropython
from machine import Pin

micropython.alloc_emergency_exception_buf(100)

bouton_b = Pin("B_BUTTON", Pin.IN, Pin.PULL_UP)
appuis = 0


def signaler(instant):
    # Exécutée hors de l'interruption : print() et calculs sont permis.
    print("B pressé à", instant, "ms, appui n°", appuis)


def appui(pin):
    # Callback matériel : un entier, pas d'objet créé.
    global appuis
    appuis += 1
    micropython.schedule(signaler, ticks_ms())


bouton_b.irq(appui, Pin.IRQ_FALLING, hard=True)
print("Appuyer sur B pendant 10 secondes")
try:
    sleep(10)
finally:
    bouton_b.irq(None)
```

### Essayer le callback matériel

1. Lancer le programme : la console écrit `Appuyer sur B pendant 10 secondes`.
2. Appuyer sur le bouton B : une ligne donne l'instant de l'appui en millisecondes et son numéro. Elle est écrite par `signaler()`, hors de l'interruption.
3. Appuyer plusieurs fois : si un contact rebondit, deux lignes se suivent à quelques millisecondes près. Au bout de 10 secondes, le programme se termine.

### Partager une variable

Une variable partagée entre un callback matériel et le programme principal peut changer entre deux lectures. Pour lire ou modifier plusieurs valeurs ensemble sans être interrompu, encadrer l'accès par `etat = machine.disable_irq()` et `machine.enable_irq(etat)`, le plus brièvement possible.
