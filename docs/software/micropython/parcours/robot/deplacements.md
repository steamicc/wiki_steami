---
title: Déplacements de base
sidebar_position: 2
description: 'Avancer, reculer, tourner.'
---

<!-- cspell:ignore activites projets -->

# Déplacements de base

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois.

Le robot part dès le lancement du programme : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/micropython/parcours/robot).

![Le robot vu de dessus avance pendant 2 secondes, recule pendant 2 secondes, tourne à gauche pendant 1 seconde, puis à droite pendant 1 seconde. Il s’arrête une seconde entre deux mouvements.](/img/diagrams/parcours-robot-deplacements.svg)

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; la console les annonce.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-simple/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-simple" />.

**En Arduino** : [Déplacements de base](/docs/software/arduino/parcours/robot/deplacements).
