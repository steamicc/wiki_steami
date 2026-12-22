---
title: Entrée analogique
sidebar_position: 3
description: "Lire une tension, par exemple celle d'un potentiomètre."
---

<!-- cspell:ignore activites projets -->

# Entrée analogique

Une entrée analogique mesure une tension, pas seulement 0 ou 1. Ce programme lit vingt fois la tension de P2 et l'écrit dans la console, en nombre brut et en volts.

`machine.ADC` mesure la tension d'une broche analogique : P0 à P4 et P10. `read_u16()` donne un nombre de 0 (0 V) à 65535 (la tension d'alimentation du microcontrôleur, environ 3,3 V). Câblage : un potentiomètre, ses deux bornes extrêmes sur 3V3 et GND, son curseur sur P2.

```python file=.external/micropython-steami-sample/examples/io/entree-analogique/main.py

```

**Dossier** : <LienSample id="io/entree-analogique" />.

La tension sur une broche ne doit jamais dépasser 3,3 V. Une broche en l'air donne une valeur qui dérive : relier P2 à GND donne une valeur proche de 0, et à 3V3 une valeur proche de 65535.
