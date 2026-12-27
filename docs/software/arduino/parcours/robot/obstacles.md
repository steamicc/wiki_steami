---
title: Éviter les obstacles
sidebar_position: 4
description: 'Mesurer la distance, reculer et tourner avant de toucher.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Éviter les obstacles

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Comme dans le programme MicroPython, une distance de 0 (pas d'écho) compte comme une voie libre, et sans écho le capteur redonne sa dernière mesure valide.

Le robot part dès la mise sous tension : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/arduino/parcours/robot).

![Le robot vu de dessus, face à un mur. Voie libre : il avance. À moins de 20 centimètres : il s’arrête et allume ses deux LED. Il recule ensuite pendant une demi-seconde, puis tourne à droite pendant 0,7 seconde, et repart.](/img/diagrams/parcours-robot-obstacles.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. Le moniteur série donne la distance toutes les 200 ms. MENU arrête le robot à la fin de la manœuvre en cours.

**En MicroPython** : [Éviter les obstacles](/docs/software/micropython/parcours/robot/obstacles).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-ultrasonic/robot-ks4034f-ultrasonic.ino

```

<EssayerExemple id="activites/robot-ks4034f-ultrasonic" source="sample" />
