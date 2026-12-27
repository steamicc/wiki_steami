---
title: 'Exemple Led : LED'
sidebar_position: 2
sidebar_label: 'LED'
description: 'Exemple Led de la bibliothèque STeaMi pour Arduino : allumer la LED RGB en rouge, vert et bleu, puis faire clignoter le bleu.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Led : LED

Exemple **Led** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : allumer la LED RGB de la carte dans ses trois couleurs, puis la faire clignoter.

## Ce qu'on observe

La console écrit `RGB LED: red, green, blue, then blue blinks.`, puis la LED RGB s'allume en rouge, en vert et en bleu, une demi-seconde chacun, pendant que la console écrit `red`, `green` et `blue`. Le bleu clignote ensuite quatre fois, la LED s'éteint une demi-seconde, puis tout recommence.

[![La LED s'allume en rouge, en vert puis en bleu et la console écrit red, green, blue. Le bleu clignote ensuite quatre fois.](/img/diagrams/exemple-led-arduino.svg)](pathname:///img/diagrams/exemple-led-arduino.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Led/Led.ino

```

<EssayerExemple id="STEAMI_BOARD/Led" />

## Comment ça marche

`SteamiLed` pilote les trois broches de la LED RGB, `LED_RED`, `LED_GREEN` et `LED_BLUE`, câblées de la même façon sur les trois releases. Elle n'a pas de `begin()` : le premier appel met les trois broches en sortie.

- `on(couleur)` allume une couleur et laisse les autres comme elles sont : deux couleurs allumées ensemble se mélangent, le rouge et le bleu donnent du magenta. Chaque couleur est allumée ou éteinte, sans intensité.
- `off(couleur)` éteint une couleur, et `off()` les trois.
- `toggle(couleur)` inverse une couleur : huit appels, séparés de 150 ms, font clignoter le bleu quatre fois.

Les couleurs sont `SteamiLed::RED`, `SteamiLed::GREEN` et `SteamiLed::BLUE`, de type `SteamiLed::Color`.

Le détail de la classe est dans [LEDs](../../../../explorer/led-boutons/leds.md).

## En MicroPython

Le même exemple s'appelle [Led](../../../../../micropython/reference/exemples/steami-board/entrees-sorties/led.md) dans la couche `steami` de MicroPython : `Led` à la place de `SteamiLed`. Il montre en plus le jaune, le cyan, le magenta et le blanc, fait clignoter le bleu trois fois et non quatre, et la console écrit le nom de chaque couleur.
