---
title: Sans les classes de la bibliothèque
sidebar_position: 6
description: 'Lire les boutons A, B et MENU par leurs broches.'
---

<!-- cspell:ignore activites projets -->

# Sans les classes de la bibliothèque

La classe `Buttons` suffit dans presque tous les programmes. A, B et MENU se lisent aussi avec `machine.Pin` : chaque bouton est une broche d'entrée.

Un bouton appuyé relie sa broche à la masse : `value()` donne `0`. Il faut activer la résistance de tirage interne avec `Pin.PULL_UP`, sinon la broche « flotte » quand le bouton est relâché : sa valeur change toute seule.

Ce programme allume la LED en rouge avec A, en vert avec B et en bleu avec MENU, tant que le bouton est appuyé :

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

## Essayer

[![Bouton relâché : la broche, tirée vers 3,3 V, lit 1 et la LED est éteinte. Bouton appuyé : la broche est reliée à la masse, lit 0, et la LED est allumée](/img/diagrams/commandes-pilote.svg)](pathname:///img/diagrams/commandes-pilote.svg)

1. Garder le bouton A enfoncé : la LED s'allume en rouge, et le reste tant que le doigt appuie.
2. Relâcher le bouton : la LED s'éteint aussitôt.
3. Garder A et B enfoncés ensemble : le rouge et le vert donnent du jaune. Avec MENU en plus, la LED devient blanche.

## Comment ça marche

`value()` lit le niveau à l'instant de l'appel, sans anti-rebond ni mémoire des appuis brefs. Les interruptions de broche (`Pin.irq()`) et leurs règles sont décrites dans [Timers et interruptions](/docs/software/micropython/explorer/avance/timers). Les flèches du D-PAD, elles, passent par l'expandeur MCP23009E : voir [Réagir au D-PAD avec des fonctions](/docs/software/micropython/explorer/led-boutons/boutons/dpad).

Ne pas mélanger `Buttons` et un `Pin.irq()` sur ces trois boutons : `Buttons` prend déjà leurs lignes d'interruption (EXTI 7, 8 et 0).
