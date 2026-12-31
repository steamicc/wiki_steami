---
title: Robot KS4034F
sidebar_position: 4
description: 'Six croquis en Arduino pour piloter le robot Keyestudio KS4034F avec la carte STeaMi : moteurs, déplacements, suivi de ligne, obstacles, radar et banc de test.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

![Un personnage conduit un petit robot à quatre roues le long d'une ligne noire ; plus loin, un autre lui fait signe de s'arrêter devant un cône](/img/software/parcours/parcours-robot-banniere.webp)

export const cartes = [
{
titre: 'Tester les moteurs',
texte: "Faire tourner chaque roue, dans un sens puis dans l'autre.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/moteurs',
ancres: ['robot-ks4034f-control-motors'],
},
{
titre: 'Déplacements de base',
texte: 'Avancer, reculer, tourner.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/deplacements',
ancres: ['robot-ks4034f-simple'],
},
{
titre: 'Suivre une ligne',
texte: 'Trois capteurs sous le robot, une ligne noire au sol.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/suivi-de-ligne',
ancres: ['robot-ks4034f-line-follower'],
},
{
titre: 'Éviter les obstacles',
texte: 'Mesurer la distance, reculer et tourner avant de toucher.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/obstacles',
ancres: ['robot-ks4034f-ultrasonic'],
},
{
titre: 'Un radar à ultrason',
texte: "Balayer devant soi, puis partir vers l'espace le plus libre.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/radar',
ancres: ['robot-ks4034f-servo-scanner'],
},
{
titre: 'Banc de test complet',
texte: 'Tous les organes du robot, un par un.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/arduino/parcours/robot/banc-de-test',
ancres: ['robot-ks4034f-complete'],
},
];

<!-- cspell:ignore activites Keyestudio -->

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur ([où l'acheter](/docs/hardware/ou-se-procurer#robot)). Le pilote du robot, `ks4034f.h` et `ks4034f.cpp`, est recopié dans le dossier de chaque croquis, car un croquis Arduino ne compile que son propre dossier. Il est sous licence GPL-3.0, comme le module MicroPython dont il vient, écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage).

D'après l'en-tête du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`Wire`, comme `I2C(3)` en MicroPython) ;
- le servomoteur de la tourelle est sur P0, comme dans le code MicroPython ; la documentation MakeCode parle de P14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Sans robot, ou si rien ne répond à l'adresse 0x30, les croquis écrivent `Robot KS4034F introuvable (pas de réponse à l'adresse I2C 0x30)` et ne font rien d'autre. Le bouton MENU de la carte remplace le Ctrl+C du programme MicroPython pour arrêter les démonstrations sans fin. Les messages du moniteur série sont en français.

Les croquis démarrent dès la mise sous tension et font tourner les roues tout de suite, le banc de test compris. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de le mettre en marche.

Écart avec le module MicroPython : P0 n'a pas de canal de timer ; en MicroPython, `servo.py` pilote le servomoteur en logiciel, par interruptions du Timer 2, alors qu'en Arduino la bibliothèque `Servo` du cœur STM32duino s'en charge.

<AccueilCartes cartes={cartes} />
