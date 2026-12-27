---
title: La consommation du capteur de distance
sidebar_position: 3
description: 'Le capteur arrêté, puis en mesure.'
---

<!-- cspell:ignore activites projets -->

# La consommation du capteur de distance

Le programme compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Premier cas, OFF : le capteur de distance est arrêté, c’est le témoin. Second cas, ON : il mesure en continu la distance d’un obstacle. L’écart est la moyenne ON moins la moyenne OFF.](/img/diagrams/parcours-consommation-distance.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le programme recommence ; un tour dure environ 26 s. La série OFF arrête vraiment la mesure continue du capteur (`stop_ranging()`) ; la série ON lit la distance à chaque mesure du courant.

```python file=.external/micropython-steami-sample/examples/activites/battery-distance/main.py

```

**Dossier** : <LienSample id="activites/battery-distance" />.

**En Arduino** : [La consommation du capteur de distance](/docs/software/arduino/parcours/consommation/distance).
