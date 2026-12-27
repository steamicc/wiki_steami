---
title: Un radar à ultrason
sidebar_position: 5
description: "Balayer devant soi, puis partir vers l'espace le plus libre."
---

<!-- cspell:ignore activites projets -->

# Un radar à ultrason

Le programme tourne le capteur à ultrason de −90° à +90° (7 angles) avec le servomoteur, pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %. Le servomoteur est piloté par le logiciel (Timer 2), ce qui reste à confirmer sur le robot.

Le robot part dès le lancement du programme : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/micropython/parcours/robot).

![La tourelle du robot vise sept angles, de −90° à +90°. Dans l’exemple, la plus grande distance, 180 centimètres, est à 60° : le robot pivote dans cette direction, puis avance pendant 2 secondes.](/img/diagrams/parcours-robot-radar.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : la tourelle tourne d'un angle à l'autre, la console montre un histogramme des distances, et les LED du robot montrent la direction choisie. Ctrl+C arrête le robot.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-servo-scanner/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-servo-scanner" />.

**En Arduino** : [Un radar à ultrason](/docs/software/arduino/parcours/robot/radar).
