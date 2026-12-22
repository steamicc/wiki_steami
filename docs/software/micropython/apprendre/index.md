---
title: Apprendre
sidebar_position: 2
description: 'Apprendre à programmer la carte STeaMi en MicroPython, une notion à la fois.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Premiers programmes',
texte: 'LED, boutons et son : trois programmes courts pour faire réagir la carte.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED RGB allumée en jaune',
lien: '/docs/software/micropython/apprendre/premiers-programmes',
},
{
titre: 'Bases de Python',
texte: 'Variables, conditions, boucles, listes et fonctions : 18 programmes, un défi et sa solution pour chacun.',
image: '/img/software/micropython/bases/boucles-imbriquees.webp',
alt: "L'écran rond rempli par un damier jaune et bleu, dessiné par une boucle dans une boucle",
lien: '/docs/software/micropython/apprendre/bases',
},
{
titre: 'Premiers montages',
texte: 'Brancher un servomoteur sur le connecteur edge et le faire tourner.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/micropython/apprendre/montages',
},
];

# Apprendre

Des programmes courts, une notion à la fois, à suivre dans l'ordre. Aucun prérequis : la carte et son câble suffisent, sauf pour les montages.

<AccueilCartes cartes={cartes} />

Les fiches I-novmicro du Wiki@LAB suivent la même progression, avec un déroulé pour la classe : voir [Fiches du Wiki@LAB](../parcours/fiches-lab.md).

## Voir aussi

- La même page [en Arduino](../../arduino/apprendre/index.md) et [en blocs](../../blocs/apprendre/index.md).
