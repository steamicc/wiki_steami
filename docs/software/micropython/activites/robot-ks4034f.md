---
title: Robot KS4034F
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keyestudio -->

Robot KS4034F

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, [`ks4034f.py`](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/ks4034f.py), est sous licence GPL-3.0, comme le reste du dépôt ; il est écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage). Le [README du dossier](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F) décrit son API.

D'après le code du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`I2C("I2CEXT")`) ;
- le servomoteur de la tourelle est sur P0 ; la docstring et la documentation MakeCode parlent de la broche 14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Les programmes démarrent dès leur lancement : sauf le banc de test complet, ils font partir le robot tout seul. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de lancer le programme. Pour que le robot roule loin de l'ordinateur, installer le programme et le pilote sur la carte (voir [Lancer un programme](./#lancer-un-programme)). Ctrl+C dans la console arrête les démonstrations sans fin ; les messages de la console sont en français.

Le servomoteur ne bouge pas en MicroPython : P0 n'a pas de canal de timer sur le STM32WB55, et `set_servo_angle()` désactive le servomoteur après avoir essayé tous les timers, avec un message dans la console. En Arduino, la bibliothèque `Servo` du cœur STM32duino le fait bouger.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Test des moteurs {#robot-ks4034f-control-motors}

Le programme teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; la console nomme le moteur testé.

**Programme** : [robot/KS4034F/control_motors](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/control_motors). Il importe `ks4034f.py`, placé dans le dossier parent.

**En Arduino** : [Test des moteurs](../../arduino/activites/robot-ks4034f#robot-ks4034f-control-motors).

## Déplacements de base {#robot-ks4034f-simple}

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; la console les annonce.

**Programme** : [robot/KS4034F/example_simple.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_simple.py).

**En Arduino** : [Déplacements de base](../../arduino/activites/robot-ks4034f#robot-ks4034f-simple).

## Suivi de ligne {#robot-ks4034f-line-follower}

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. La console donne l'état des capteurs. Ctrl+C arrête le robot.

**Programme** : [robot/KS4034F/example_line_follower.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_line_follower.py).

**En Arduino** : [Suivi de ligne](../../arduino/activites/robot-ks4034f#robot-ks4034f-line-follower).

## Évitement d'obstacles {#robot-ks4034f-ultrasonic}

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Une distance de 0 (pas d'écho) compte comme une voie libre.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. La console donne la distance toutes les 200 ms. Ctrl+C arrête le robot.

**Programme** : [robot/KS4034F/example_ultrasonic.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_ultrasonic.py).

**En Arduino** : [Évitement d'obstacles](../../arduino/activites/robot-ks4034f#robot-ks4034f-ultrasonic).

## Radar à ultrason {#robot-ks4034f-servo-scanner}

Le programme tourne le capteur à ultrason de −90° à +90° (7 angles) avec le servomoteur, pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : en MicroPython, la tourelle ne bouge pas (voir l'introduction de cette section) : les 7 mesures visent la même direction, et le robot pivote surtout vers la gauche. La console montre un histogramme des distances. Ctrl+C arrête le robot. Le croquis Arduino fait tourner la tourelle.

**Programme** : [robot/KS4034F/example_servo_scanner.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_servo_scanner.py).

**En Arduino** : [Radar à ultrason](../../arduino/activites/robot-ks4034f#robot-ks4034f-servo-scanner).

## Banc de test complet {#robot-ks4034f-complete}

Un module de tests des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations : évitement d'obstacles et suivi de ligne. Lancé, le programme affiche le mode d'emploi, puis exécute `run_all_tests()`, où seul le test du servomoteur est actif, les autres étant en commentaire. Les autres fonctions s'appellent depuis le REPL, robot branché à l'ordinateur. Pour que `example_complete` et le pilote `ks4034f` soient importables au REPL, monter le dossier `robot/KS4034F` avant d'ouvrir le REPL, ou copier les deux fichiers sur la carte (`mpremote cp ks4034f.py example_complete.py :`, puis `mpremote repl`) :

```bash
cd robot/KS4034F
mpremote mount . repl
```

Puis, au REPL :

```text
>>> from example_complete import *
>>> robot = KS4034F()
>>> test_motors(robot)
```

Les fonctions sont `test_motors`, `test_movements`, `test_leds`, `test_servo`, `test_line_tracking`, `test_ultrasonic`, `demo_obstacle_avoidance`, `demo_line_following` et `run_all_tests`. Appeler `robot.cleanup()` à la fin.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles, branché à l'ordinateur par le câble USB.

**Ce qu'on observe** : au lancement, la console affiche le mode d'emploi, puis les essais d'initialisation du servomoteur, qui ne bouge pas. Ctrl+C interrompt un test ou une démonstration (`Interruption par l'utilisateur`).

**Programme** : [robot/KS4034F/example_complete.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/robot/KS4034F/example_complete.py).

**En Arduino** : [Banc de test complet](../../arduino/activites/robot-ks4034f#robot-ks4034f-complete). Le croquis remplace le REPL par un menu : un chiffre envoyé sur le port série lance un test.
