---
title: Robot KS4034F
sidebar_position: 7
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore Keyestudio activites evitement -->

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, `ks4034f.py`, est copié dans le dossier de chaque programme, avec `servo.py` (voir par exemple <LienSample id="activites/robot-ks4034f-simple" />) ; sa docstring décrit son API. Il est sous licence GPL-3.0, comme le reste du dépôt, et écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage).

D'après le code du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`I2C("I2CEXT")`) ;
- le servomoteur de la tourelle est sur P0, piloté par le module `servo.py` (voir [Balayage d'un servomoteur](./servomoteur.md#pwm-servo-sweep)) ; la documentation MakeCode parle de la broche 14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Les programmes démarrent dès leur lancement : sauf le banc de test complet, ils font partir le robot tout seul. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de lancer le programme, y compris avec le bouton **Essayer sur la carte**. Pour que le robot roule loin de l'ordinateur, installer le programme, le pilote et `servo.py` sur la carte (voir [Lancer un programme](./index.md#lancer-un-programme)). Ctrl+C dans la console arrête les démonstrations sans fin ; les messages de la console sont en français.

P0 n'a pas de canal de timer sur le STM32WB55 : `servo.py` produit les impulsions du servomoteur par interruptions du Timer 2, comme la bibliothèque `Servo` d'Arduino.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Test des moteurs {#robot-ks4034f-control-motors}

Le programme teste les 4 moteurs un par un : chaque moteur tourne 1 s en avant, puis 1 s en arrière, à 25 %, puis le robot s'arrête. Le test se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : chaque roue tourne dans un sens puis dans l'autre ; la console nomme le moteur testé.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-control-motors/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-control-motors" />.

**En Arduino** : [Test des moteurs](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-control-motors).

## Déplacements de base {#robot-ks4034f-simple}

À 50 %, le robot avance 2 s, recule 2 s, tourne à gauche 1 s puis à droite 1 s, avec un arrêt d'une seconde entre chaque mouvement. La démonstration se fait une fois.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles.

**Ce qu'on observe** : le robot enchaîne les quatre mouvements ; la console les annonce.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-simple/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-simple" />.

**En Arduino** : [Déplacements de base](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-simple).

## Suivi de ligne {#robot-ks4034f-line-follower}

Le robot suit une ligne noire sur fond blanc avec ses 3 capteurs infrarouges. Il avance si la ligne est au centre, corrige à gauche ou à droite sinon, et s'arrête en faisant clignoter ses LED s'il perd la ligne. S'il voit la ligne à gauche et à droite mais pas au centre (« Intersection ou fin »), il avance tout droit, les deux LED allumées. « Ligne au centre » est testé en premier : les cas « Virage à gauche » et « Virage à droite » ne sont jamais atteints.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, et une ligne noire sur fond blanc, par exemple du ruban adhésif noir sur une feuille.

**Ce qu'on observe** : le robot suit la ligne ; ses LED montrent le sens de la correction. La console donne l'état des capteurs. Ctrl+C arrête le robot.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-line-follower/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-line-follower" />.

**En Arduino** : [Suivi de ligne](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-line-follower).

## Évitement d'obstacles {#robot-ks4034f-ultrasonic}

Le robot avance à 35 % ; sous 20 cm d'un obstacle, il allume ses LED, s'arrête, recule 0,5 s puis tourne à droite 0,7 s. Une distance de 0 (pas d'écho) compte comme une voie libre.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles et son capteur à ultrason, et quelques obstacles.

**Ce qu'on observe** : le robot évite les obstacles devant lui. La console donne la distance toutes les 200 ms. Ctrl+C arrête le robot.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-ultrasonic/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-ultrasonic" />.

**En Arduino** : [Évitement d'obstacles](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-ultrasonic).

## Radar à ultrason {#robot-ks4034f-servo-scanner}

Le programme tourne le capteur à ultrason de −90° à +90° (7 angles) avec le servomoteur, pivote vers l'angle le plus dégagé, puis avance 2 s ; si tout est à moins de 30 cm, il recule et tourne. En cas d'égalité, la direction la plus à gauche est choisie. Le pivot est estimé au temps : 1 s pour 90° à 50 %. Le servomoteur est piloté par le logiciel (Timer 2), ce qui reste à confirmer sur le robot.

**Matériel** : une carte (V1a, V1b ou V1c), le robot KS4034F avec ses piles, sa tourelle à servomoteur et son capteur à ultrason.

**Ce qu'on observe** : la tourelle tourne d'un angle à l'autre, la console montre un histogramme des distances, et les LED du robot montrent la direction choisie. Ctrl+C arrête le robot.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-servo-scanner/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-servo-scanner" />.

**En Arduino** : [Radar à ultrason](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-servo-scanner).

## Banc de test complet {#robot-ks4034f-complete}

Un module de tests des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations de 20 s chacune : évitement d'obstacles et suivi de ligne. Lancé, le programme affiche le mode d'emploi, puis exécute `run_all_tests(robot)`, qui enchaîne les six tests (environ 45 s, robot à l'arrêt entre deux tests). Les autres fonctions s'appellent depuis le REPL, robot branché à l'ordinateur. Pour que `main` et le pilote `ks4034f` soient importables au REPL, monter le dossier de l'exemple avant d'ouvrir le REPL, ou copier les fichiers sur la carte (`mpremote cp main.py ks4034f.py servo.py :`, puis `mpremote repl`) :

```bash
cd examples/activites/robot-ks4034f-complete
mpremote mount . repl
```

Puis, au REPL :

```text
>>> from main import *
>>> robot = KS4034F()
>>> robot.begin()
>>> tester_moteurs(robot)
```

Les fonctions sont `tester_moteurs`, `tester_mouvements`, `tester_leds`, `tester_servo`, `tester_suivi_ligne`, `tester_ultrason`, `demo_evitement`, `demo_suivi_ligne` et `run_all_tests`. Appeler `robot.cleanup()` à la fin. Le programme écrit aussi sur le bus I²C du robot : il échoue sans lui.

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles, branché à l'ordinateur par le câble USB.

**Ce qu'on observe** : au lancement, la console affiche le mode d'emploi, puis les six tests : chaque roue tourne dans un sens puis dans l'autre, le robot enchaîne avance, recul et virages, les LED clignotent, la tourelle balaie, puis la console donne les capteurs de ligne et la distance. Laisser de la place autour du robot : il roule pendant le test des mouvements. Ctrl+C interrompt un test ou une démonstration (`Interruption par l'utilisateur`).

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-complete/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-complete" />.

**En Arduino** : [Banc de test complet](../../arduino/activites/robot-ks4034f.md#robot-ks4034f-complete). Le croquis remplace le REPL par un menu : un chiffre envoyé sur le port série lance un test.
