---
title: Tester les moteurs
sidebar_position: 1
description: "Faire tourner chaque roue, dans un sens puis dans l'autre."
---

<!-- cspell:ignore activites projets -->

# Tester les moteurs

Le programme teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois.

Les roues tournent dès le lancement du programme : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/micropython/parcours/robot).

![Le robot vu de dessus, quatre fois, l’avant en haut. Le programme fait tourner la roue avant droite, puis l’avant gauche, l’arrière droite et l’arrière gauche. Chaque roue tourne une seconde en avant, puis une seconde en arrière.](/img/diagrams/parcours-robot-moteurs.svg)

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; la console nomme le moteur testé.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-control-motors/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-control-motors" />.

**En Arduino** : [Tester les moteurs](/docs/software/arduino/parcours/robot/moteurs).
