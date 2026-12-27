---
title: Robot KS4034F
sidebar_position: 4
description: 'Six programmes en MicroPython pour piloter le robot Keyestudio KS4034F avec la carte STeaMi : moteurs, déplacements, suivi de ligne, obstacles, radar et banc de test.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

![Un personnage conduit un petit robot à quatre roues le long d'une ligne noire ; plus loin, un autre lui fait signe de s'arrêter devant un cône](/img/software/parcours/parcours-robot-banniere.webp)

export const cartes = [
{
titre: 'Tester les moteurs',
texte: "Faire tourner chaque roue, dans un sens puis dans l'autre.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/moteurs',
ancres: ['robot-ks4034f-control-motors'],
},
{
titre: 'Déplacements de base',
texte: 'Avancer, reculer, tourner.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/deplacements',
ancres: ['robot-ks4034f-simple'],
},
{
titre: 'Suivre une ligne',
texte: 'Trois capteurs sous le robot, une ligne noire au sol.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/suivi-de-ligne',
ancres: ['robot-ks4034f-line-follower'],
},
{
titre: 'Éviter les obstacles',
texte: 'Mesurer la distance, reculer et tourner avant de toucher.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/obstacles',
ancres: ['robot-ks4034f-ultrasonic'],
},
{
titre: 'Un radar à ultrason',
texte: "Balayer devant soi, puis partir vers l'espace le plus libre.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/radar',
ancres: ['robot-ks4034f-servo-scanner'],
},
{
titre: 'Banc de test complet',
texte: 'Tous les organes du robot, un par un.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c, dont le connecteur edge se branche sur le robot',
lien: '/docs/software/micropython/parcours/robot/banc-de-test',
ancres: ['robot-ks4034f-complete'],
},
];

<!-- cspell:ignore Keyestudio activites evitement -->

Ces activités pilotent le robot Keyestudio KS4034F, une voiture à quatre roues prévue pour la carte micro:bit, avec la STeaMi branchée sur son connecteur. Le pilote du robot, `ks4034f.py`, est copié dans le dossier de chaque programme, avec `servo.py` (voir par exemple <LienSample id="activites/robot-ks4034f-simple" />) ; sa docstring décrit son API. Il est sous licence GPL-3.0, comme le reste du dépôt, et écrit en s'inspirant de la bibliothèque MakeCode de Keyestudio, citée en référence (ce n'en est pas un portage).

D'après le code du pilote :

- les moteurs et les deux LED du robot sont commandés par un contrôleur STC15 à l'adresse I²C 0x30, sur le bus I²C externe du connecteur (`I2C("I2CEXT")`) ;
- le servomoteur de la tourelle est sur P0, piloté par le module `servo.py` (voir [Balayage d'un servomoteur](/docs/software/micropython/apprendre/montages/servomoteur#pwm-servo-sweep)) ; la documentation MakeCode parle de la broche 14, à vérifier sur le robot ;
- le capteur à ultrason a son TRIG sur P15 et son ECHO sur P16 ;
- les capteurs de suivi de ligne sont sur P3 (gauche), P4 (centre) et P10 (droite).

Les programmes démarrent dès leur lancement et font tourner les roues tout de suite, le banc de test compris. Poser le robot sur une cale, roues en l'air, ou au sol avec de la place, avant de lancer le programme, y compris avec le bouton **Essayer sur la carte**. Pour que le robot roule loin de l'ordinateur, installer le programme, le pilote et `servo.py` sur la carte (voir [Lancer un programme](/docs/software/micropython/projets#lancer-un-programme)). Ctrl+C dans la console arrête les démonstrations sans fin ; les messages de la console sont en français.

P0 n'a pas de canal de timer sur le STM32WB55 : `servo.py` produit les impulsions du servomoteur par interruptions du Timer 2, comme la bibliothèque `Servo` d'Arduino.

<AccueilCartes cartes={cartes} />
