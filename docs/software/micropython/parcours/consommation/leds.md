---
title: La consommation des LED
sidebar_position: 1
description: 'Le courant de chaque couleur.'
---

<!-- cspell:ignore activites projets -->

# La consommation des LED

Le programme mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Le programme mesure d’abord le courant avec les trois LED éteintes : c’est le témoin. Il allume ensuite la rouge, la verte, la bleue, puis les paires, puis les trois. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-leds.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le programme recommence 10 s plus tard. La console donne les écarts au témoin. Les LED sont éteintes à la fin de chaque essai et à l'arrêt du programme.

```python file=.external/micropython-steami-sample/examples/activites/battery-led/main.py

```

**Dossier** : <LienSample id="activites/battery-led" />.

**En Arduino** : [La consommation des LED](/docs/software/arduino/parcours/consommation/leds).
