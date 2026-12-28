---
title: Apprendre
sidebar_position: 2
description: 'Apprendre à programmer la carte STeaMi en blocs, une notion à la fois.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Premiers programmes',
texte: "LED, boutons, son, texte et mesure à l'écran : cinq programmes courts pour faire réagir la carte.",
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED RGB allumée en jaune',
lien: '/docs/software/blocs/apprendre/premiers-programmes',
},
{
titre: 'Bases de la programmation',
texte: 'Variables, conditions, boucles, listes et fonctions : une notion par programme, avec un défi.',
image: '/img/software/micropython/bases/variables.webp',
alt: 'Écran rond de la carte : le titre Compteur et le nombre 2 en grand',
lien: '/docs/software/blocs/apprendre/bases',
},
{
titre: 'Mesurer avec les capteurs',
texte: "Un thermomètre, un détecteur d'inclinaison et un relevé à ouvrir dans un tableur.",
image: '/img/software/fiches/i15-mesure.webp',
alt: 'Écran rond de la STeaMi V1c : le titre Mesure 1, 25.6 °C au centre, puis 1002.8 hPa et 23.4 % en bas',
lien: '/docs/software/blocs/apprendre/mesurer',
},
{
titre: 'Premiers montages',
texte: 'Brancher des LED, un potentiomètre, une photorésistance et un servomoteur.',
image: '/img/diagrams/montage-feu-tricolore.svg',
alt: 'Schéma du montage : trois LED sur P6, P7 et P8, chacune avec sa résistance',
lien: '/docs/software/blocs/apprendre/montages',
},
{
titre: 'Des blocs au code',
texte: 'Lire le MicroPython ou le JavaScript que donnent les blocs, pour passer au texte.',
image: '/blocs/carte__premier-programme.svg',
alt: 'Un programme en blocs qui affiche un titre et la température',
lien: '/docs/software/blocs/apprendre/des-blocs-au-code',
},
];

# Apprendre

Des programmes courts, une notion à la fois, à suivre dans l'ordre. Aucun prérequis : la carte et son câble suffisent, sauf pour les montages.

<AccueilCartes cartes={cartes} />

Plusieurs de ces pages sont adaptées des fiches I-novmicro du Wiki@LAB, qui proposent aussi un déroulé pour la classe : voir [Pour la classe](../../pour-la-classe/index.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/apprendre/index.md) et [en Arduino](../../arduino/apprendre/index.md).
