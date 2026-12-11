---
title: "LED"
sidebar_position: 2
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# LED

<!-- ORIGINE steami-board.md#led : Led -->
**Ce qu'on observe** : `RGB LED: red, green, blue, then blue blinks.`, puis la LED RGB s'allume en rouge, en vert et en bleu, une demi-seconde chacun, pendant que la console écrit `red`, `green` et `blue`. Le bleu clignote ensuite quatre fois, la LED s'éteint une demi-seconde, puis tout recommence.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Led/Led.ino

```

**Comment ça marche** : `SteamiLed` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel met les trois broches en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le bleu donnent du magenta. Chaque couleur est allumée ou éteinte, sans intensité.
- `off(couleur)` éteint une couleur, et `off()` les trois.
- `toggle(couleur)` inverse une couleur : huit appels, séparés de 150 ms, font clignoter le bleu quatre fois.

Les couleurs sont `SteamiLed::RED`, `SteamiLed::GREEN` et `SteamiLed::BLUE`, de type `SteamiLed::Color`. Voir aussi [LEDs](../../../io/leds.md).

<EssayerExemple id="STEAMI_BOARD/Led" />
