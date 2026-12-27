---
title: Tester les moteurs
sidebar_position: 1
description: "Faire tourner chaque roue, dans un sens puis dans l'autre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Tester les moteurs

Le croquis teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois, au démarrage ; le bouton RESET le relance.

Les roues tournent dès la mise sous tension : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/arduino/parcours/robot).

![Le robot vu de dessus, quatre fois, l’avant en haut. Le programme fait tourner la roue avant droite, puis l’avant gauche, l’arrière droite et l’arrière gauche. Chaque roue tourne une seconde en avant, puis une seconde en arrière.](/img/diagrams/parcours-robot-moteurs.svg)

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; le moniteur série nomme le moteur testé.

**En MicroPython** : [Tester les moteurs](/docs/software/micropython/parcours/robot/moteurs).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-control-motors/robot-ks4034f-control-motors.ino

```

<EssayerExemple id="activites/robot-ks4034f-control-motors" source="sample" />
