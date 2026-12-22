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
texte: 'LED, boutons, son et écran : quatre programmes courts pour faire réagir la carte.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED RGB allumée en jaune',
lien: '/docs/software/blocs/apprendre/premiers-programmes',
},
{
titre: 'Premiers montages',
texte: 'Brancher un servomoteur sur le connecteur edge et le faire tourner.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/blocs/apprendre/montages',
},
];

# Apprendre

Des programmes courts, une notion à la fois, à suivre dans l'ordre. Aucun prérequis : la carte et son câble suffisent, sauf pour les montages.

<AccueilCartes cartes={cartes} />

Les variables, les conditions, les boucles et les fonctions sont expliquées une par une [en MicroPython](../../micropython/apprendre/bases/index.md) seulement.

Les fiches I-novmicro du Wiki@LAB suivent la même progression, avec un déroulé pour la classe : voir [Fiches du Wiki@LAB](../../micropython/parcours/fiches-lab.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/apprendre/index.md) et [en Arduino](../../arduino/apprendre/index.md).
