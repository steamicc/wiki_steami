---
title: Jouer un son
sidebar_position: 3
description: 'Une note tant que le bouton est appuyé.'
---

<!-- cspell:ignore activites projets -->

# Jouer un son

Le buzzer joue un la, 440 Hz, tant que le bouton A est appuyé.

![Deux courbes l’une sous l’autre. En haut, le bouton A est appuyé trois fois, plus ou moins longtemps. En bas, le buzzer reçoit un signal carré pendant chaque appui, et rien entre les appuis.](/img/diagrams/bases-son.svg)

`tone(fréquence)` de la couche `steami` produit un signal carré à la fréquence demandée, en hertz, jusqu'au prochain `tone()` ou `no_tone()`. `tone(fréquence, durée)` s'arrête seul après la durée indiquée en millisecondes, sans bloquer le programme.

```python run simuler consigne="Activer le son, puis garder le doigt sur A : la note dure autant que l'appui."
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

Pour jouer une mélodie, enchaîner des appels à `tone()` avec une durée, chacun suivi d'un `sleep_ms()` de la même durée (voir [Buzzer](/docs/software/micropython/explorer/son/buzzer)).

**La suite** : [Écrire à l'écran](/docs/software/micropython/apprendre/premiers-programmes/texte)
