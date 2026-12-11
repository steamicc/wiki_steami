---
title: "Pads"
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Pads

<!-- ORIGINE steami-board.md#pads : Pads -->
**Ce qu'on observe** : la console écrit d'abord `P24 open: LED off`. Quand le fil à pince crocodile relie P24 à la masse, la LED branchée sur P28 s'allume, le buzzer fait un bip bref et la console écrit `P24 grounded: LED on` ; quand le contact cesse, la LED s'éteint et la console écrit `P24 open: LED off`. Rien ne s'écrit tant que l'état ne change pas.

Si l'extenseur ne répond pas, la console écrit `No pad expander: no answer` après le message `E10`, et plus rien ensuite.

**Matériel** : une LED en série avec une résistance de 220 Ω, entre le 3V3 (anode) et P28 (cathode), et un fil à pince crocodile qui relie P24 à un pad GND.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pads/Pads.ino

```

**Comment ça marche** : les quatre pads pour pinces crocodile P24, P25, P28 et P29 ne sont pas des broches du microcontrôleur : ce sont les GPIO 0 à 3 de l'extenseur MCP23009E, présent sur les trois releases. `SteamiPad` les pilote à travers l'extenseur partagé de la carte, le même que celui de `SteamiButtons`. `SteamiPad contact(STEAMI_PAD_P24);` et `SteamiPad light(STEAMI_PAD_P28);` créent un objet par pad (voir [Pads](../../../io/pads.md)).

- `contact.setInput(true)` met P24 en entrée avec la résistance de tirage : il lit 1 en l'air, 0 relié à la masse. Il renvoie `false` si l'extenseur ne répond pas : `setup()` s'arrête alors, et `loop()`, qui teste `isAvailable()`, ne fait rien.
- `light.write(true)` met P28 en sortie, relâché. Les sorties de l'extenseur sont à drain ouvert : elles tirent le courant vers la masse mais n'en fournissent pas. C'est pourquoi la LED va du 3V3 au pad, et s'allume quand `write(false)` met le pad à 0.

La boucle lit P24 toutes les 20 ms et n'agit que quand son état change, grâce à `last`, qui vaut `-1` au départ : d'où la première ligne. `tone(SPEAKER, 880, 100)` joue un la à 880 Hz pendant 100 ms sans bloquer la boucle.

<EssayerExemple id="STEAMI_BOARD/Pads" />
