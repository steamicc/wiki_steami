---
title: Sans les classes de la bibliothèque
sidebar_position: 6
description: 'Lire les boutons A, B et MENU par leurs broches.'
---

<!-- cspell:ignore activites projets -->

# Sans les classes de la bibliothèque

La classe `Buttons` suffit dans presque tous les programmes. A, B et MENU se lisent aussi avec `machine.Pin`, en entrée avec la résistance de tirage (`Pin.PULL_UP`) : `value()` vaut 0 quand le bouton est enfoncé.

```python run
from machine import Pin

bouton_a = Pin("A_BUTTON", Pin.IN, Pin.PULL_UP)
print("A enfoncé" if bouton_a.value() == 0 else "A relâché")
```

Ce code lit le niveau à l'instant de l'appel, sans anti-rebond ni mémoire des appuis brefs. Les interruptions de broche (`Pin.irq()`) et leurs règles sont décrites dans [Timers et interruptions](/docs/software/micropython/explorer/avance/timers). Les flèches du D-PAD, elles, passent par l'expandeur MCP23009E : voir [Réagir au D-PAD avec des fonctions](/docs/software/micropython/explorer/led-boutons/boutons/dpad).

Ne pas mélanger `Buttons` et un `Pin.irq()` sur ces trois boutons : `Buttons` prend déjà leurs lignes d'interruption (EXTI 7, 8 et 0).
