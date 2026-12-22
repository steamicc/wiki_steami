---
title: Suivre un parcours
sidebar_position: 5
description: "Des séries d'activités en Arduino pour approfondir un thème avec la carte STeaMi, sur plusieurs séances."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Réseaux de cartes',
texte: 'Trois scénarios Bluetooth où capteurs, relais et actionneurs échangent des mesures.',
image: '/img/software/arduino/activites/scenario-3-relay-1-v1c.webp',
alt: 'Écran d’une carte relais : « STeaMi-R1 » et « Relais maillé »',
lien: '/docs/software/arduino/parcours/scenarios',
},
{
titre: 'Robot KS4034F',
texte: 'Six programmes pour piloter le robot Keyestudio KS4034F : suivi de ligne, obstacles et radar.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "La carte STeaMi V1c vue de dessus : l'écran rond, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/arduino/parcours/robot',
},
{
titre: 'Mesurer la consommation',
texte: "Le courant tiré de la batterie quand la LED, le buzzer, l'écran, un capteur ou la radio travaillent.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond : arc blanc gradué de 0 à 100',
lien: '/docs/software/arduino/parcours/consommation',
},
{
titre: 'Calibrer les capteurs',
texte: 'Comparer à une référence, corriger, vérifier : accéléromètre, température, boussole et microphone.',
image: '/img/software/arduino/jumelles/ecran-boussole-v1c.webp',
alt: "Boussole sur l'écran rond : cadran gradué avec les points cardinaux et une aiguille",
lien: '/docs/software/arduino/parcours/calibrer',
},
{
titre: 'Fiches du Wiki@LAB',
texte: 'Les fiches pédagogiques I-novmicro du LAB, de la prise en main à l’ExAO.',
image: '/img/software/arduino/jumelles/ecran-humidite-v1c.webp',
alt: "Une mesure de l'air sur l'écran rond, au-dessus d'une barre",
lien: '/docs/software/arduino/parcours/fiches-lab',
},
];

# Suivre un parcours

Des séries d'activités sur un même thème, à suivre sur plusieurs séances. Elles supposent des [bases de programmation](../apprendre/index.md) et, pour certaines, du matériel ou plusieurs cartes.

<AccueilCartes cartes={cartes} />

Les [modules Jacdac](../../micropython/parcours/jacdac/index.md) se programment en MicroPython seulement.

## Voir aussi

- La même page [en MicroPython](../../micropython/parcours/index.md) et [en blocs](../../blocs/parcours/index.md).
