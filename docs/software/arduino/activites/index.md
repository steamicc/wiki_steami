---
title: Activités
sidebar_position: 11
description: 'Projets et activités Arduino (C++) prêts à téléverser sur la carte STeaMi : jeux, son, Bluetooth, robot, calibration et fiches du Wiki@LAB.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites Keyestudio -->

export const cartes = [
{
titre: 'Jeux et démo',
texte: 'Snake, Dino Steam, Puissance 4 et démo à menus de la carte sur l’écran rond.',
image: '/img/software/arduino/activites/dino-steam-v1c.png',
alt: "L'écran d'accueil du jeu Dino Steam sur STeaMi",
lien: '/docs/software/arduino/activites/jeux-et-demo',
},
{
titre: 'Son',
texte: 'Sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer.',
image: '/img/software/arduino/activites/sound-meter-v1c.png',
alt: 'Sonomètre affiché sur l’écran rond de la carte STeaMi',
lien: '/docs/software/arduino/activites/son',
},
{
titre: 'Bluetooth',
texte: 'Balise, détection de proximité, chasse au trésor chaud-froid, trilatération et dialogue GATT.',
image: '/img/software/arduino/activites/ble-hot-cold-v1c.png',
alt: 'Écran de la chasse au trésor Bluetooth chaud-froid sur STeaMi',
lien: '/docs/software/arduino/activites/bluetooth',
},
{
titre: 'Scénarios à plusieurs cartes',
texte: 'Trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.',
image: '/img/software/arduino/activites/scenario-1-relay-v1c.png',
alt: 'Écran d’une carte relais dans un scénario Bluetooth à plusieurs cartes',
lien: '/docs/software/arduino/activites/scenarios',
},
{
titre: 'LED et servomoteur',
texte: 'Trois petits croquis pour piloter une LED et un servomoteur sur le connecteur edge.',
image: '/img/software/arduino/activites/led-blink-v1c.png',
alt: 'Écran de l’activité LED clignotante sur STeaMi',
lien: '/docs/software/arduino/activites/led-et-servomoteur',
},
{
titre: 'Calibrer les capteurs',
texte: 'Comparer et corriger accéléromètre, température, boussole et microphone en classe.',
image: '/img/software/blocs/boussole-cap-v1c.png',
alt: 'Boussole affichée sur l’écran rond de la carte STeaMi',
lien: '/docs/software/arduino/activites/calibration',
},
{
titre: 'Activités du Wiki@LAB',
texte: 'Parcours de 21 fiches pédagogiques progressives du LAB (en MicroPython : prise en main et ExAO).',
image: '/img/software/blocs/environnement-mesures-v1c.png',
alt: 'Affichage météo et température sur l’écran rond de la STeaMi',
lien: '/docs/software/arduino/activites/wiki-lab',
},
{
titre: 'Robot KS4034F',
texte: 'Six croquis pour piloter le robot Keyestudio KS4034F : suivi de ligne, obstacles et radar.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'Carte STeaMi V1c prête à être branchée sur le connecteur edge d’un robot',
lien: '/docs/software/arduino/activites/robot-ks4034f',
},
{
titre: 'Consommation électrique',
texte: 'Neuf activités de mesure du courant sur batterie (LED, buzzer, capteurs, écran et BLE).',
image: '/img/software/micropython/jumelles/ecran-graphe-v1c.png',
alt: 'Courbe de mesure tracée en direct sur l’écran rond de la STeaMi',
lien: '/docs/software/arduino/activites/consommation',
},
];

# Activités

Des projets complets en Arduino (C++) à téléverser sur la carte — jeux, son, Bluetooth, robot, calibration et fiches pédagogiques. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie directement le programme déjà compilé depuis le navigateur.

## Les activités

<AccueilCartes cartes={cartes} />

## Bon à savoir avant de commencer

- **Compatibilité V1a, V1b et V1c** : les activités qui utilisent l'écran tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)). L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../ecran)). Sauf mention contraire, le moniteur série est à 115200 bauds.
- **Équivalents MicroPython interopérables** : chaque croquis reprend le comportement du programme [en MicroPython](../../micropython/activites/) — mêmes boutons, mêmes seuils, mêmes textes et mêmes trames Bluetooth, octet pour octet. Une carte Arduino et une carte MicroPython peuvent jouer ensemble une même activité à plusieurs cartes.
- **Sources et installation locale** : les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (portage de [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), licence GPL-3.0). Pour les compiler localement, installer la bibliothèque STeaMi : voir [Avant de commencer](../capteurs#avant-de-commencer).
- **Fiches pédagogiques** : les 21 fiches ExAO du LAB (rédigées en MicroPython) sont également disponibles sur le [Wiki@LAB (I-NOVMICRO #2)](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](./wiki-lab)).

:::note Pas encore essayées sur une carte

Les descriptions de cette section viennent de la lecture du code des croquis à la version v1.11.0. Aucune de ces activités n'a encore été essayée sur une carte.

:::
