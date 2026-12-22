---
title: Premiers programmes
sidebar_position: 2.5
description: Faire clignoter la LED RGB, lire les boutons A, B et MENU et jouer un son en MicroPython, avec les broches de la carte STeaMi.
---

# Premiers programmes

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. Les trois programmes de cette page les pilotent par leurs broches, avec `machine.Pin`, sans driver de capteur.

Les programmes de cette page fonctionnent à l'identique sur les V1a, V1b et V1c. Le bouton **Essayer sur la carte** les lance depuis le navigateur (voir [Premier essai pas à pas](./premier-essai.md)). Pour les lancer depuis l'ordinateur, voir [mpremote](./outils/mpremote/index.md) ou [Thonny](./outils/thonny/index.md).

## Noms des broches

Le firmware MicroPython de la carte nomme les broches. Il est inutile de connaître les numéros de broches du microcontrôleur : `Pin("LED_RED")` suffit.

| Nom de broche | Élément de la carte          | Logique                |
| ------------- | ---------------------------- | ---------------------- |
| `LED_RED`     | LED RGB, canal rouge         | `1` = allumée          |
| `LED_GREEN`   | LED RGB, canal vert          | `1` = allumée          |
| `LED_BLUE`    | LED RGB, canal bleu          | `1` = allumée          |
| `LED_BLE`     | LED bleue Bluetooth          | `1` = allumée          |
| `A_BUTTON`    | bouton A (partagé avec P5)   | `0` = appuyé, pull-up  |
| `B_BUTTON`    | bouton B (partagé avec P11)  | `0` = appuyé, pull-up  |
| `MENU_BUTTON` | bouton MENU                  | `0` = appuyé, pull-up  |
| `SPEAKER`     | buzzer                       | `tone()` / `no_tone()` |
| `print()`     | port série USB (via DAPLink) | 115200 bauds           |

Ce sont les mêmes noms qu'en Arduino. Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `Buttons` de la couche `steami` (voir [Entrées et sorties](./io/boutons.md)), qui lit aussi A, B et MENU.

## Faire clignoter la LED RGB

Le programme allume successivement les trois couleurs et écrit la couleur courante dans la console.

```python run
# Fait clignoter la LED RGB en rouge, vert puis bleu.
from machine import Pin
from time import sleep_ms

rouge = Pin("LED_RED", Pin.OUT)
vert = Pin("LED_GREEN", Pin.OUT)
bleu = Pin("LED_BLUE", Pin.OUT)

while True:
    rouge.on()
    print("Rouge")
    sleep_ms(500)
    rouge.off()
    vert.on()
    print("Vert")
    sleep_ms(500)
    vert.off()
    bleu.on()
    print("Bleu")
    sleep_ms(500)
    bleu.off()
```

En allumant deux canaux en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu). La classe `Led` de la couche `steami` fait la même chose avec des noms de couleurs (voir [LEDs](./io/leds.md)).

## Lire les boutons

Un bouton appuyé relie sa broche à la masse : la lecture donne `0`. Il faut donc activer la résistance de tirage interne avec `Pin.PULL_UP`, sinon la broche « flotte » quand le bouton est relâché.

```python run
# A allume le rouge, B le vert, MENU le bleu.
from machine import Pin

rouge = Pin("LED_RED", Pin.OUT)
vert = Pin("LED_GREEN", Pin.OUT)
bleu = Pin("LED_BLUE", Pin.OUT)

# Un bouton appuyé relie la broche à la masse : on active le pull-up interne.
bouton_a = Pin("A_BUTTON", Pin.IN, Pin.PULL_UP)
bouton_b = Pin("B_BUTTON", Pin.IN, Pin.PULL_UP)
bouton_menu = Pin("MENU_BUTTON", Pin.IN, Pin.PULL_UP)

while True:
    rouge.value(bouton_a.value() == 0)
    vert.value(bouton_b.value() == 0)
    bleu.value(bouton_menu.value() == 0)
```

## Jouer un son

`tone(fréquence)` de la couche `steami` produit un signal carré à la fréquence demandée, en hertz, jusqu'au prochain `tone()` ou `no_tone()`. `tone(fréquence, durée)` s'arrête seul après la durée indiquée en millisecondes, sans bloquer le programme.

```python run
# Joue une note tant que le bouton A est appuyé.
from machine import Pin
from steami import tone, no_tone

bouton_a = Pin("A_BUTTON", Pin.IN, Pin.PULL_UP)

while True:
    if bouton_a.value() == 0:
        tone(440)  # la 440 Hz
    else:
        no_tone()
```

Pour jouer une mélodie, enchaîner des appels à `tone()` avec une durée, chacun suivi d'un `sleep_ms()` de la même durée (voir [Buzzer](./io/buzzer.md)).

## Étapes suivantes

- [Bases de Python](./bases-python/index.md) : variables, conditions, boucles et fonctions, un programme court et un défi pour chacune.
- [Installer le logiciel de la carte](./installation.md) : le firmware MicroPython et ses drivers.
- [Capteurs](./capteurs/index.md) : lire les capteurs de la carte.
- [Écran](./ecran/index.md) : dessiner et afficher des mesures sur l'écran rond.
