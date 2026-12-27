---
title: Éviter les obstacles
sidebar_position: 4
description: 'Mesurer la distance, reculer et tourner avant de toucher.'
---

<!-- cspell:ignore activites projets -->

# Éviter les obstacles

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Sans écho, le capteur redonne sa dernière mesure valide. Il donne 0 si aucune mesure n'a encore réussi, et le programme compte alors la voie comme libre.

Le robot part dès le lancement du programme : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/micropython/parcours/robot).

![Le robot vu de dessus, face à un mur. Voie libre : il avance. À moins de 20 centimètres : il s’arrête et allume ses deux LED. Il recule ensuite pendant une demi-seconde, puis tourne à droite pendant 0,7 seconde, et repart.](/img/diagrams/parcours-robot-obstacles.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. La console donne la distance toutes les 200 ms. Ctrl+C arrête le robot.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-ultrasonic/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-ultrasonic" />.

**En Arduino** : [Éviter les obstacles](/docs/software/arduino/parcours/robot/obstacles).
