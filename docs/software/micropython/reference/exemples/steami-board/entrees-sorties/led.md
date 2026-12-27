---
title: 'Exemple led.py : LED'
sidebar_position: 2
sidebar_label: 'LED'
description: 'Exemple led.py de la couche steami de MicroPython : allumer la LED RGB dans chaque couleur, puis faire clignoter le bleu.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple led.py : LED

Exemple `led.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : allumer la LED RGB de la carte dans les sept couleurs qu'elle peut former, puis la faire clignoter.

## Ce qu'on observe

La LED RGB s'allume en rouge, en vert, en bleu, puis en jaune, cyan, magenta et blanc, une demi-seconde chacun, pendant que la console écrit le nom de chaque couleur : `red`, `green`, `blue`, `yellow`… Le bleu clignote ensuite trois fois, puis tout recommence. **Arrêter** éteint la LED.

[![La LED s'allume en rouge, en vert puis en bleu et la console écrit red, green, blue. Suivent yellow, cyan, magenta et white, puis trois éclats bleus.](/img/diagrams/exemple-led.svg)](pathname:///img/diagrams/exemple-led.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/led.py

```

## Comment ça marche

`Led` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel sur une couleur met sa broche en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le vert donnent du jaune, les trois du blanc. Chaque couleur est allumée ou éteinte, sans intensité.
- `off()` éteint les trois couleurs, et `off(couleur)` une seule.
- `toggle(couleur)` inverse une couleur : six appels, séparés de 150 ms, font clignoter le bleu trois fois.

`STEPS` donne chaque étape : son nom et ses couleurs, `Led.RED`, `Led.GREEN` ou `Led.BLUE`. Le bloc `finally` éteint la LED quand le programme est interrompu.

Le détail de la classe est dans [LEDs](../../../../explorer/led-boutons/leds.md).

## En Arduino

Le même exemple s'appelle [Led](../../../../../arduino/reference/exemples/steami-board/entrees-sorties/led.md) dans la bibliothèque Arduino : `SteamiLed` à la place de `Led`. Il n'allume que les trois couleurs seules.
