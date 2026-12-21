---
title: Activités
sidebar_position: 10
description: Des activités en blocs pour la carte STeaMi, à faire en classe.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Calibrer les capteurs',
texte: 'Comparer la mesure à une référence, en déduire une correction et la vérifier, pour l’accéléromètre, la température, la boussole et le microphone.',
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: 'Boussole affichée sur l’écran rond de la carte STeaMi',
lien: '/docs/software/blocs/activites/calibration',
},
{
titre: 'Bluetooth entre cartes',
texte: 'Faire communiquer plusieurs cartes, d’une balise lue sur un téléphone à une chaîne capteur, relais et actionneur, et mesurer ce que la radio consomme.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: 'Écran rond d’une carte STeaMi qui annonce son nom et sa distance en Bluetooth',
lien: '/docs/software/blocs/activites/bluetooth',
},
{
titre: 'Consommation électrique',
texte: 'Mesurer le courant tiré de la batterie quand les LED, le buzzer, l’écran ou un capteur travaillent.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100 sous le titre « Batterie »',
lien: '/docs/software/blocs/activites/consommation',
},
{
titre: 'Son',
texte: 'Sonomètre, interrupteur à claquement, accordeur et auto-test du buzzer.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre sur l’écran rond : jauge verte du niveau sonore, valeur en dB SPL et maximum atteint',
lien: '/docs/software/blocs/activites/son',
},
{
titre: 'Jeux',
texte: 'Snake, Dino Steam et Puissance 4 sur l’écran rond, avec les boutons de la carte.',
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu Serpent rond : le titre, puis « MENU : jouer » et « A/B : tourner »',
lien: '/docs/software/blocs/activites/jeux-et-demo',
},
{
titre: 'Servomoteur',
texte: 'Le balayage d’un servomoteur branché sur le connecteur edge, avec le bloc de la catégorie Actionneurs. Les LED sont dans Entrées et sorties.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/blocs/activites/servomoteur',
},
];

# Activités en blocs

Les activités de cette section se programment en blocs sur [vittascience.steami.cc](https://vittascience.steami.cc/steami/). Chaque page montre les blocs à assembler et, en dessous, le MicroPython qu'ils produisent. La même activité existe [en MicroPython](../../micropython/activites/index.md) et [en Arduino](../../arduino/activites/index.md), avec des programmes plus complets.

## Les activités

<AccueilCartes cartes={cartes} />
