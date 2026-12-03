---
title: Robot KS4034F
sidebar_position: 7
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites Keyestudio -->

Robot KS4034F

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, `ks4034f.h` et `ks4034f.cpp`, est recopié dans le dossier de chaque croquis, car un croquis Arduino ne compile que son propre dossier. Il est sous licence GPL-3.0, comme le module MicroPython dont il vient, écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage).

D'après l'en-tête du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`Wire`, comme `I2C(3)` en MicroPython) ;
- le servomoteur de la tourelle est sur P0, comme dans le code MicroPython ; la documentation MakeCode parle de P14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Sans robot, ou si rien ne répond à l'adresse 0x30, les croquis écrivent `Robot KS4034F introuvable (pas de réponse à l'adresse I2C 0x30)` et ne font rien d'autre. Le bouton MENU de la carte remplace le Ctrl+C du programme MicroPython pour arrêter les démonstrations sans fin. Les messages du moniteur série sont en français.

Les croquis démarrent dès la mise sous tension, comme les programmes MicroPython : sauf le banc de test complet, ils font partir le robot tout seul. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le mettre en marche.

Écart avec le module MicroPython : en MicroPython, P0 n'a pas de canal de timer et le servomoteur ne bouge pas ; en Arduino, la bibliothèque `Servo` du cœur STM32duino le fait bouger.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Test des moteurs {#robot-ks4034f-control-motors}

Le croquis teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois, au démarrage ; le bouton RESET le relance.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; le moniteur série nomme le moteur testé.

**En MicroPython** : [robot/KS4034F/control_motors](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/control_motors).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-control-motors/robot-ks4034f-control-motors.ino

```

<EssayerExemple id="activites/robot-ks4034f-control-motors" source="sample" />

## Déplacements de base {#robot-ks4034f-simple}

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois, au démarrage ; le bouton RESET la relance.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; le moniteur série les annonce.

**En MicroPython** : [robot/KS4034F/example_simple.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_simple.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-simple/robot-ks4034f-simple.ino

```

<EssayerExemple id="activites/robot-ks4034f-simple" source="sample" />

## Suivi de ligne {#robot-ks4034f-line-follower}

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. Comme dans l'original, « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. Le moniteur série donne l'état des capteurs toutes les 50 ms. MENU arrête le robot.

**En MicroPython** : [robot/KS4034F/example_line_follower.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_line_follower.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-line-follower/robot-ks4034f-line-follower.ino

```

<EssayerExemple id="activites/robot-ks4034f-line-follower" source="sample" />

## Évitement d'obstacles {#robot-ks4034f-ultrasonic}

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Comme dans l'original, une distance de 0 (pas d'écho) compte comme une voie libre, et sans écho le capteur redonne sa dernière mesure valide.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. Le moniteur série donne la distance toutes les 200 ms. MENU arrête le robot à la fin de la manœuvre en cours.

**En MicroPython** : [robot/KS4034F/example_ultrasonic.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_ultrasonic.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-ultrasonic/robot-ks4034f-ultrasonic.ino

```

<EssayerExemple id="activites/robot-ks4034f-ultrasonic" source="sample" />

## Radar à ultrason {#robot-ks4034f-servo-scanner}

Le servomoteur tourne le capteur à ultrason de −90° à +90° (7 angles). Le robot pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : la tourelle balaie, puis le robot part vers l'espace le plus libre ; ses LED montrent la direction choisie. Le moniteur série montre un histogramme des distances. MENU arrête le robot à la fin du mouvement en cours.

**En MicroPython** : [robot/KS4034F/example_servo_scanner.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_servo_scanner.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-servo-scanner/robot-ks4034f-servo-scanner.ino

```

<EssayerExemple id="activites/robot-ks4034f-servo-scanner" source="sample" />

## Banc de test complet {#robot-ks4034f-complete}

Un banc de test des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations de 20 s chacune : évitement d'obstacles et suivi de ligne. Au démarrage, le croquis lance tous les tests de base ; comme dans l'original, seul le test du servomoteur y est actif, les autres sont en commentaire. Il attend ensuite un chiffre sur le port série : 1 à 6 lancent un test (`testMotors`, `testMovements`, `testLeds`, `testServo`, `testLineTracking`, `testUltrasonic`), 7 et 8 les démonstrations, 0 tous les tests de base. Dans l'original, ces fonctions s'appelaient depuis la console MicroPython.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et un terminal série qui envoie des caractères, comme le moniteur série de l'Arduino IDE.

**Ce qu'on observe** : au démarrage, seule la tourelle bouge ; le moniteur série affiche le menu des tests. MENU arrête le test ou la démonstration en cours : le croquis écrit `Interruption par l'utilisateur`, arrête le robot et réaffiche le menu.

**En MicroPython** : [robot/KS4034F/example_complete.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_complete.py).

```cpp file=.external/arduino-steami-sample/examples/activites/robot-ks4034f-complete/robot-ks4034f-complete.ino

```

<EssayerExemple id="activites/robot-ks4034f-complete" source="sample" />
