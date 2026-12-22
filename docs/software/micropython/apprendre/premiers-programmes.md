---
title: Premiers programmes
sidebar_position: 1
description: Faire clignoter la LED RGB, lire les boutons A, B et MENU et jouer un son en MicroPython, avec les broches de la carte STeaMi.
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore asyncio activites -->

# Premiers programmes

La LED RGB, les boutons A, B et MENU, le buzzer et le port série sont reliés directement au microcontrôleur STM32WB55. Les trois programmes de cette page les pilotent par leurs broches, avec `machine.Pin`, sans driver de capteur.

Les programmes de cette page fonctionnent à l'identique sur les V1a, V1b et V1c. Le bouton **Essayer sur la carte** les lance depuis le navigateur (voir [Premier essai pas à pas](../demarrer/premier-essai.md)). Pour les lancer depuis l'ordinateur, voir [mpremote](../outils/mpremote/index.md) ou [Thonny](../outils/thonny/index.md).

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

Ce sont les mêmes noms qu'en Arduino. Les quatre boutons directionnels (D-PAD) ne sont pas reliés directement au microcontrôleur : ils passent par un circuit d'extension d'entrées-sorties. Ils se lisent avec la classe `Buttons` de la couche `steami` (voir [Entrées et sorties](../explorer/led-boutons/boutons.md)), qui lit aussi A, B et MENU.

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

En allumant deux canaux en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu). La classe `Led` de la couche `steami` fait la même chose avec des noms de couleurs (voir [LEDs](../explorer/led-boutons/leds.md)).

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

Pour jouer une mélodie, enchaîner des appels à `tone()` avec une durée, chacun suivi d'un `sleep_ms()` de la même durée (voir [Buzzer](../explorer/son/buzzer.md)).

## Démo à menus {#demo}

Une démo à menus, écrite avec `asyncio`, qui fait le tour de la carte. Le menu principal propose `LED`, `BOUTONS`, `BUZZER`, `CAPTEURS`, `GESTES`, `ÉCRAN` et `BLE` :

- **LED** : allumer ou éteindre la LED rouge, bleue ou verte ;
- **BOUTONS** : afficher le bouton appuyé ;
- **BUZZER** : jouer une mélodie, avec un anneau de progression autour de l'écran ;
- **CAPTEURS** : température, humidité, distance et lumière, mises à jour en continu ;
- **GESTES** : le geste de la main vu par le capteur APDS-9960 ;
- **ÉCRAN** : quatre démos graphiques, TEXTE, GRIS, ANIM (un cube 3D qui tourne) et STEAMI (un visage qui cligne de l'œil) ;
- **BLE** : RECEVOIR cherche les appareils Bluetooth proches et les montre un par un ; ÉMETTRE lance l'échange de distance entre cartes STeaMi décrit dans [Réseau de cartes qui partagent leur distance](../projets/plusieurs.md#ble-steami-adv).

Le programme compte dix fichiers Python : `main.py`, un module par menu (`led.py`, `button.py`, `buzzer.py`, `sensors.py`, `gesture.py`, `screen.py`, `ble.py`), `pins.py`, qui crée l'écran et les capteurs, et `advertizing.py`, l'échange de distance que lance ÉMETTRE. Les dix fichiers vont tous sur la carte. Le programme est trop gros pour le bouton **Essayer sur la carte** (disque en RAM trop petit pour tous ses fichiers) : le copier sur la carte avec `mpremote cp *.py :` depuis le dossier de l'exemple, ou le lancer sans rien copier avec `mpremote mount . repl` puis `import main` (voir [Lancer un programme](../projets/index.md#lancer-un-programme)).

**Matériel** : une carte, V1a, V1b ou V1c. La V1c n'a pas de capteur de lumière et de gestes : CAPTEURS y affiche « Lum: 0 » et GESTES « Pas de capteur ». BLE demande la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)) ; ÉMETTRE demande une autre carte STeaMi qui fait tourner cette démo, en MicroPython ou en Arduino, ou l'activité [Réseau de cartes qui partagent leur distance](../projets/plusieurs.md#ble-steami-adv).

**Ce qu'on observe** : A et B parcourent le menu, MENU entre dans un sous-menu ou en sort. Les textes à l'écran et les messages de la console sont en français. Toutes les notes d'une mélodie sont jouées. Une recherche BLE qui ne trouve rien affiche « Aucun résultat ». La recherche BLE est active : elle lit aussi les noms envoyés en réponse de scan.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS, GESTES et ECRAN](/img/software/micropython/activites/demo-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : MENU en haut, puis LED, sélectionné avec une flèche sur une barre grise, BOUTONS, BUZZER, CAPTEURS et GESTES](/img/software/micropython/activites/demo-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/demo/main.py norun

```

**Dossier** : <LienSample id="activites/demo" />.

**En Arduino** : [Démo à menus](../../arduino/apprendre/premiers-programmes.md#demo).

## Étapes suivantes

- [Bases de Python](./bases/index.md) : variables, conditions, boucles et fonctions, un programme court et un défi pour chacune.
- [Installer le logiciel de la carte](../demarrer/installation.md) : le firmware MicroPython et ses drivers.
- [Explorer la carte](../explorer/index.md) : lire les capteurs de la carte.
- [Écran](../explorer/ecran/index.md) : dessiner et afficher des mesures sur l'écran rond.
