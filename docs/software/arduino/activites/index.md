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
image: '/img/software/arduino/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu : « SERPENT ROND », puis « MENU : jouer » et « A/B : tourner »',
lien: '/docs/software/arduino/activites/jeux-et-demo',
},
{
titre: 'Son',
texte: 'Sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer.',
image: '/img/software/arduino/activites/sound-meter-v1c.webp',
alt: 'Sonomètre sur l’écran rond : jauge verte du niveau sonore, valeur en dB SPL et maximum atteint',
lien: '/docs/software/arduino/activites/son',
},
{
titre: 'Bluetooth',
texte: 'Balise, détection de proximité, chasse au trésor chaud-froid, trilatération et dialogue GATT.',
image: '/img/software/arduino/activites/ble-beacon-v1c.webp',
alt: 'Écran de la balise Bluetooth : « BALISE BLE », la température annoncée, le nom de la carte et « Annonce en cours »',
lien: '/docs/software/arduino/activites/bluetooth',
},
{
titre: 'Scénarios à plusieurs cartes',
texte: 'Trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.',
image: '/img/software/arduino/activites/scenario-3-relay-1-v1c.webp',
alt: 'Écran d’une carte relais d’un scénario à plusieurs cartes : « STeaMi-R1 » et « Relais maillé »',
lien: '/docs/software/arduino/activites/scenarios',
},
{
titre: 'Servomoteur',
texte: 'Un petit croquis pour balayer un servomoteur branché sur le connecteur edge. Les LED sont dans Entrées et sorties.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/arduino/activites/servomoteur',
},
{
titre: 'Calibrer les capteurs',
texte: 'Comparer et corriger accéléromètre, température, boussole et microphone en classe.',
image: '/img/software/arduino/jumelles/ecran-boussole-v1c.webp',
alt: 'Boussole sur l’écran rond : cadran gradué avec les points cardinaux et une aiguille qui indique le nord',
lien: '/docs/software/arduino/activites/calibration',
},
{
titre: 'Activités du Wiki@LAB',
texte: 'Parcours de 21 fiches pédagogiques progressives du LAB (en MicroPython : prise en main et ExAO).',
image: '/img/software/arduino/jumelles/ecran-humidite-v1c.webp',
alt: 'Mesure d’humidité sur l’écran rond : la valeur en pourcentage au-dessus d’une barre, avec « BME280 » en bas',
lien: '/docs/software/arduino/activites/wiki-lab',
},
{
titre: 'Robot KS4034F',
texte: 'Six croquis pour piloter le robot Keyestudio KS4034F : suivi de ligne, obstacles et radar.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "Carte STeaMi V1c vue de dessus, deux yeux jaunes en arc de cercle à l'écran, avec son connecteur edge qui se branche sur le robot",
lien: '/docs/software/arduino/activites/robot-ks4034f',
},
{
titre: 'Consommation électrique',
texte: 'Neuf activités de mesure du courant sur batterie (LED, buzzer, capteurs, écran et BLE).',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100 sous le titre « Batterie »',
lien: '/docs/software/arduino/activites/consommation',
},
];

# Activités

Des projets complets en Arduino (C++) à téléverser sur la carte — jeux, son, Bluetooth, robot, calibration et fiches pédagogiques. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie directement le programme déjà compilé depuis le navigateur.

## Les activités

<AccueilCartes cartes={cartes} />

## Bon à savoir avant de commencer

- **Compatibilité V1a, V1b et V1c** : les activités qui utilisent l'écran tournent sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)). L'écran de la V1c est en couleur, celui de la V1a et de la V1b en 16 niveaux de gris, sans lettres accentuées (voir [Écran](../ecran/index.md)). Sauf mention contraire, le moniteur série est à 115200 bauds.
- **Équivalents MicroPython interopérables** : chaque croquis reprend le comportement du programme [en MicroPython](../../micropython/activites/index.md) — mêmes boutons, mêmes seuils, mêmes textes et mêmes trames Bluetooth, octet pour octet. Une carte Arduino et une carte MicroPython peuvent jouer ensemble une même activité à plusieurs cartes.
- **Sources et installation locale** : les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) (portage de [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample), licence GPL-3.0). Pour les compiler localement, installer la bibliothèque STeaMi : voir [Avant de commencer](../capteurs/index.md#avant-de-commencer).
- **Fiches pédagogiques** : les 21 fiches ExAO du LAB (rédigées en MicroPython) sont également disponibles sur le [Wiki@LAB (I-NOVMICRO #2)](https://wiki.labaixbidouille.com/projets/inovmicro-exao) (voir [Activités du Wiki@LAB](./wiki-lab.md)).

:::note Pas encore essayées sur une carte

Les descriptions de cette section viennent de la lecture du code des croquis à la version v1.11.0. Aucune de ces activités n'a encore été essayée sur une carte.

:::
