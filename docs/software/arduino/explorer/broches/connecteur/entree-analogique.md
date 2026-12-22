---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Entrée analogique

Une entrée analogique mesure une tension, pas seulement 0 ou 1. Ce croquis lit vingt fois la tension de P2 et l'écrit dans le moniteur série, en nombre brut et en volts.

`analogRead()` mesure la tension d'une broche analogique : P0 à P4 et P10. Par défaut, elle donne un nombre sur 10 bits (0 à 1023) ; `analogReadResolution(16)` le donne sur 16 bits, comme `read_u16()` en MicroPython, de 0 (0 V) vers 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). La valeur maximale réellement lue est à confirmer. Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```cpp file=.external/arduino-steami-sample/examples/io/entree-analogique/entree-analogique.ino

```

<EssayerExemple id="io/entree-analogique" source="sample" />

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche du maximum.
