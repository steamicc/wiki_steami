---
title: Un radar à ultrason
sidebar_position: 5
description: "Balayer devant soi, puis partir vers l'espace le plus libre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un radar à ultrason

Le servomoteur tourne le capteur à ultrason de −90° à +90° (7 angles). Le robot pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %.

Le robot part dès la mise sous tension : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/arduino/parcours/robot).

![La tourelle du robot vise sept angles, de −90° à +90°. Dans l’exemple, la plus grande distance, 180 centimètres, est à 60° : le robot pivote dans cette direction, puis avance pendant 2 secondes.](/img/diagrams/parcours-robot-radar.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : la tourelle balaie, puis le robot part vers l'espace le plus libre ; ses LED montrent la direction choisie. Le moniteur série montre un histogramme des distances. MENU arrête le robot à la fin du mouvement en cours.

**En MicroPython** : [Un radar à ultrason](/docs/software/micropython/parcours/robot/radar).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-servo-scanner/robot-ks4034f-servo-scanner.ino

```

<EssayerExemple id="activites/robot-ks4034f-servo-scanner" source="sample" />
