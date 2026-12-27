---
title: La consommation du capteur de distance
sidebar_position: 3
description: 'Le capteur arrêté, puis en mesure.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation du capteur de distance

Le croquis compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Premier cas, OFF : le capteur de distance est arrêté, c’est le témoin. Second cas, ON : il mesure en continu la distance d’un obstacle. L’écart est la moyenne ON moins la moyenne OFF.](/img/diagrams/parcours-consommation-distance.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le croquis recommence. Un tour dure environ 26 s.

Comme dans le programme MicroPython : OFF arrête vraiment la mesure continue du capteur, et ON lit la distance à chaque mesure du courant.

**En MicroPython** : [La consommation du capteur de distance](/docs/software/micropython/parcours/consommation/distance).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-distance/battery-distance.ino

```

<EssayerExemple id="activites/battery-distance" source="sample" />
