---
title: Faire clignoter la LED
sidebar_position: 1
description: 'Rouge, vert, bleu : un premier programme qui se voit.'
---

<!-- cspell:ignore activites projets -->

# Faire clignoter la LED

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

En allumant deux canaux en même temps, on obtient du jaune (rouge + vert), du cyan (vert + bleu) ou du magenta (rouge + bleu). La classe `Led` de la couche `steami` fait la même chose avec des noms de couleurs (voir [LEDs](/docs/software/micropython/explorer/led-boutons/leds)).
