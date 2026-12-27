---
title: Banc de test complet
sidebar_position: 6
description: 'Tous les organes du robot, un par un.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets réaffiche -->

# Banc de test complet

Un banc de test des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations de 20 s chacune : évitement d'obstacles et suivi de ligne. Au démarrage, le croquis enchaîne les six tests de base, comme en MicroPython : environ 45 s, robot à l'arrêt entre deux tests. Il attend ensuite un chiffre sur le port série : 1 à 6 lancent un test (`testMotors`, `testMovements`, `testLeds`, `testServo`, `testLineTracking`, `testUltrasonic`), 7 et 8 les démonstrations, 0 tous les tests de base. En MicroPython, ces fonctions s'appellent depuis le REPL.

Les roues tournent dès la mise sous tension : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/arduino/parcours/robot).

![Le robot vu de dessus, six fois. Le programme teste les moteurs un à un, puis les mouvements, les LED, le servomoteur de la tourelle, les trois capteurs de ligne et le capteur à ultrason. Deux démonstrations de 20 secondes, évitement d’obstacles et suivi de ligne, se lancent à la demande.](/img/diagrams/parcours-robot-banc-de-test.svg)

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et un terminal série qui envoie des caractères, comme le moniteur série de l'Arduino IDE.

**Ce qu'on observe** : au démarrage, chaque roue tourne dans un sens puis dans l'autre, le robot enchaîne avance, recul et virages, les LED clignotent, la tourelle balaie, puis le moniteur série donne les capteurs de ligne et la distance ; il affiche ensuite le menu des tests. Laisser de la place autour du robot : il roule pendant le test des mouvements. MENU arrête le test ou la démonstration en cours : le croquis écrit `Interruption par l'utilisateur`, arrête le robot et réaffiche le menu.

**En MicroPython** : [Banc de test complet](/docs/software/micropython/parcours/robot/banc-de-test).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-complete/robot-ks4034f-complete.ino

```

<EssayerExemple id="activites/robot-ks4034f-complete" source="sample" />
