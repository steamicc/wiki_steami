---
title: 'Exemple Pads : pads'
sidebar_position: 3
sidebar_label: 'Pads'
description: 'Exemple Pads de la bibliothèque STeaMi pour Arduino : allumer une LED et faire sonner le buzzer quand un pad est relié à la masse.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Pads : pads

Exemple **Pads** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : lire un pad d'entrée (P24) et commander une LED sur un pad de sortie (P28), avec un bip, pour montrer que les pads pour pinces crocodile servent d'entrées et de sorties.

**Matériel** : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile qui relie P24 à un pad GND.

## Ce qu'on observe

La console écrit d'abord `P24 open: LED off`. Quand le fil à pince crocodile relie P24 à la masse, la LED branchée sur P28 s'allume, le buzzer fait un bip bref et la console écrit `P24 grounded: LED on` ; quand le contact cesse, la LED s'éteint et la console écrit `P24 open: LED off`. Rien ne s'écrit tant que l'état ne change pas.

[![Le haut de la carte V1c vu de face. À gauche de l'écran, de bas en haut, les pads 3V3, P24, P25 et GND ; à droite, de bas en haut, 3V3, P29, P28 et GND. Un fil à pinces crocodile relie P24 au pad GND de gauche : c'est le contact. À droite, le pad 3V3 est relié à une résistance de 220 ohms, puis à une LED, puis au pad P28 : l'anode de la LED est du côté de 3V3, la cathode du côté de P28. La LED s'allume quand P28 est mis à 0.](/img/diagrams/commandes-pads-led.svg)](pathname:///img/diagrams/commandes-pads-led.svg)

Si l'extenseur ne répond pas, la console écrit `No pad expander: no answer` après le message `E10`, et plus rien ensuite.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

<EssayerExemple id="STEAMI_BOARD/Pads" />

## Comment ça marche

Les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E, présent sur les trois releases. `SteamiPad` les pilote à travers l'extenseur partagé de la carte, le même que celui de `SteamiButtons`. `SteamiPad contact(STEAMI_PAD_P24);` et `SteamiPad light(STEAMI_PAD_P28);` créent un objet par pad.

- `contact.setInput(true)` met P24 en entrée avec la résistance de tirage : il lit 1 en l'air, 0 relié à la masse. Il renvoie `false` si l'extenseur ne répond pas : `setup()` s'arrête alors, et `loop()`, qui teste `isAvailable()`, ne fait rien.
- `light.write(true)` met P28 en sortie, relâché. Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse mais n'en fournissent pas. C'est pourquoi la LED va du 3V3 au pad, et s'allume quand `write(false)` met le pad à 0.

La boucle lit P24 toutes les 20 ms et n'agit que quand son état change, grâce à `last`, qui vaut `-1` au départ : d'où la première ligne. `tone(SPEAKER, 880, 100)` joue un la à 880 Hz pendant 100 ms sans bloquer la boucle.

Le détail de la classe est dans [Pads](../../../../explorer/led-boutons/pads.md).

## En MicroPython

Le même exemple s'appelle [Pads](../../../../../micropython/reference/exemples/steami-board/entrees-sorties/pads.md) dans la couche `steami` de MicroPython : `Pad` à la place de `SteamiPad`. Si l'extenseur ne répond pas, le programme MicroPython écrit `The MCP23009E expander (I2C 0x20) did not answer.` et s'arrête, au lieu de `No pad expander: no answer`.
