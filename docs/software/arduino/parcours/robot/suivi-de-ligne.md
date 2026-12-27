---
title: Suivre une ligne
sidebar_position: 3
description: 'Trois capteurs sous le robot, une ligne noire au sol.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Suivre une ligne

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. Comme dans le programme MicroPython, « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

Le robot part dès la mise sous tension : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/arduino/parcours/robot).

![Le robot vu de dessus, avec ses trois capteurs à l’avant. Ligne sous le capteur du centre : il avance. Ligne sous celui de gauche : il tourne à gauche, LED gauche allumée. Sous celui de droite : il tourne à droite, LED droite allumée. Aucune ligne : il s’arrête et fait clignoter ses LED.](/img/diagrams/parcours-robot-suivi-de-ligne.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. Le moniteur série donne l'état des capteurs toutes les 50 ms. MENU arrête le robot.

**En MicroPython** : [Suivre une ligne](/docs/software/micropython/parcours/robot/suivi-de-ligne).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-line-follower/robot-ks4034f-line-follower.ino

```

<EssayerExemple id="activites/robot-ks4034f-line-follower" source="sample" />
