---
title: Lire les boutons
sidebar_position: 2
description: 'Allumer une couleur par bouton.'
---

<!-- cspell:ignore activites projets -->

# Lire les boutons

Le bouton A allume la LED en rouge, B en vert et MENU en bleu, tant qu'il est appuyé.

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
