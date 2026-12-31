---
title: Banc de test complet
sidebar_position: 6
description: 'Tous les organes du robot, un par un.'
---

<!-- cspell:ignore activites projets evitement -->

# Banc de test complet

Un module de tests des moteurs, des mouvements, des LED, du servomoteur, des capteurs de ligne et du capteur à ultrason, et deux démonstrations de 20 s chacune : évitement d'obstacles et suivi de ligne. Lancé, le programme affiche le mode d'emploi, puis exécute `run_all_tests(robot)`, qui enchaîne les six tests (environ 45 s, robot à l'arrêt entre deux tests). Les autres fonctions s'appellent depuis le REPL, robot branché à l'ordinateur. Pour que `main` et le pilote `ks4034f` soient importables au REPL, monter le dossier de l'exemple avant d'ouvrir le REPL, ou copier les fichiers sur la carte (`mpremote cp main.py ks4034f.py servo.py :`, puis `mpremote repl`) :

```bash
cd examples/activites/robot-ks4034f-complete
mpremote soft-reset mount . repl
```

Puis, au REPL :

```text
>>> from main import *
>>> robot = KS4034F()
>>> robot.begin()
>>> tester_moteurs(robot)
```

Les fonctions sont `tester_moteurs`, `tester_mouvements`, `tester_leds`, `tester_servo`, `tester_suivi_ligne`, `tester_ultrason`, `demo_evitement`, `demo_suivi_ligne` et `run_all_tests`. Appeler `robot.cleanup()` à la fin. Le programme écrit aussi sur le bus I²C du robot : il échoue sans lui.

Les roues tournent dès le lancement du programme : poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le lancer. Le branchement et le pilote sont décrits dans [Robot KS4034F](/docs/software/micropython/parcours/robot).

![Le robot vu de dessus, six fois. Le programme teste les moteurs un à un, puis les mouvements, les LED, le servomoteur de la tourelle, les trois capteurs de ligne et le capteur à ultrason. Deux démonstrations de 20 secondes, évitement d’obstacles et suivi de ligne, se lancent à la demande.](/img/diagrams/parcours-robot-banc-de-test.svg)

**Matériel** : une carte (V1a, V1b ou V1c) et le robot KS4034F avec ses piles, branché à l'ordinateur par le câble USB.

**Ce qu'on observe** : au lancement, la console affiche le mode d'emploi, puis les six tests : chaque roue tourne dans un sens puis dans l'autre, le robot enchaîne avance, recul et virages, les LED clignotent, la tourelle balaie, puis la console donne les capteurs de ligne et la distance. Laisser de la place autour du robot : il roule pendant le test des mouvements. Ctrl+C interrompt un test ou une démonstration et arrête les moteurs. Pendant l'enchaînement automatique, la console affiche alors `Interruption par l'utilisateur`.

```python file=.external/micropython-steami-sample/examples/activites/robot-ks4034f-complete/main.py

```

**Dossier** : <LienSample id="activites/robot-ks4034f-complete" />.

**En Arduino** : [Banc de test complet](/docs/software/arduino/parcours/robot/banc-de-test). Le croquis remplace le REPL par un menu : un chiffre envoyé sur le port série lance un test.
