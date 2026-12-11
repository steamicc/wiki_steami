---
title: "LED"
sidebar_position: 2
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# LED

<!-- ORIGINE steami-board.md#led : led -->
**Ce qu'on observe** : la LED RGB s'allume en rouge, en vert, en bleu, puis en jaune, cyan, magenta et blanc, une demi-seconde chacun, pendant que la console écrit le nom de chaque couleur : `red`, `green`, `blue`, `yellow`… Le bleu clignote ensuite trois fois, puis tout recommence. **Arrêter** éteint la LED.

```python file=.external/micropython-steami-lib/lib/steami/examples/led.py

```

**Comment ça marche** : `Led` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel sur une couleur met sa broche en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le vert donnent du jaune, les trois du blanc. Chaque couleur est allumée ou éteinte, sans intensité.
- `off()` éteint les trois couleurs, et `off(couleur)` une seule.
- `toggle(couleur)` inverse une couleur : six appels, séparés de 150 ms, font clignoter le bleu trois fois.

`STEPS` donne chaque étape : son nom et ses couleurs, `Led.RED`, `Led.GREEN` ou `Led.BLUE`. Le bloc `finally` éteint la LED quand le programme est interrompu. Voir aussi [LEDs](/docs/software/micropython/io/leds).

L'exemple Arduino équivalent est [Led](/docs/software/arduino/exemples/steami-board/entrees-sorties/led) ; il n'allume que les trois couleurs seules.
