---
title: La consommation des LED
sidebar_position: 1
description: 'Le courant de chaque couleur.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation des LED

Le croquis mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Le programme mesure d’abord le courant avec les trois LED éteintes : c’est le témoin. Il allume ensuite la rouge, la verte, la bleue, puis les paires, puis les trois. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-leds.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le croquis recommence 10 s plus tard. Le moniteur série donne les écarts au témoin.

**En MicroPython** : [La consommation des LED](/docs/software/micropython/parcours/consommation/leds).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-led/battery-led.ino

```

<EssayerExemple id="activites/battery-led" source="sample" />
