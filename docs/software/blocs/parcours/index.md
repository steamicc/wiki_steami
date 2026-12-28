---
title: Suivre un parcours
sidebar_position: 5
description: "Des séries d'activités en blocs pour approfondir un thème avec la carte STeaMi, sur plusieurs séances."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Modules Jacdac',
texte: "Brancher des modules sans soudure et voir leurs mesures sur l'écran, sans programmer.",
image: '/img/software/communication/jacdac-v1c.webp',
alt: 'Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte',
lien: '/docs/software/blocs/parcours/jacdac',
},
{
titre: 'Réseaux de cartes',
texte: 'Deux scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.',
image: '/img/software/micropython/activites/scenario-1-relay-v1c.webp',
alt: 'Écran d’une carte relais d’un scénario à plusieurs cartes',
lien: '/docs/software/blocs/parcours/scenarios',
},
{
titre: 'Mesurer la consommation',
texte: "Le courant tiré de la batterie quand la LED, le buzzer, l'écran, un capteur ou la radio travaillent.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100',
lien: '/docs/software/blocs/parcours/consommation',
},
{
titre: 'Calibrer les capteurs',
texte: 'Comparer à une référence, corriger, vérifier : accéléromètre, température, boussole et microphone.',
image: '/img/software/blocs/boussole-cap-v1c.webp',
alt: "Boussole sur l'écran rond : cadran gradué avec les points cardinaux et une aiguille",
lien: '/docs/software/blocs/parcours/calibrer',
},
];

# Suivre un parcours

Des séries d'activités sur un même thème, à suivre sur plusieurs séances. Elles supposent des [bases de programmation](../apprendre/index.md) et, pour certaines, du matériel ou plusieurs cartes.

<AccueilCartes cartes={cartes} />

Le [robot KS4034F](../../micropython/parcours/robot/index.md) est décrit en MicroPython.

Pour choisir une activité selon sa durée et son matériel, voir [Pour la classe](../../pour-la-classe/index.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/parcours/index.md) et [en Arduino](../../arduino/parcours/index.md).
