---
title: Démarrer
sidebar_position: 1
description: 'Préparer la carte STeaMi et lancer un premier programme en Arduino.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Installation',
texte: "Installer l'Arduino IDE, la carte STeaMi et la bibliothèque STeaMi.",
image: '/img/software/carte-v1c-branchee.jpg',
alt: 'La carte STeaMi V1c branchée par son câble USB',
lien: '/docs/software/arduino/demarrer/installation',
},
{
titre: 'Premier essai pas à pas',
texte: "Envoyer un premier croquis sur la carte et lire ce qu'il affiche.",
image: '/img/software/arduino/essayer-exemple-04-console.webp',
alt: 'Un exemple du wiki envoyé sur la carte : son code et, dessous, les mesures reçues par la console',
lien: '/docs/software/arduino/demarrer/premier-essai',
},
];

# Démarrer

Deux pages pour passer de la carte sortie de sa boîte à un premier programme en Arduino. Ensuite, [Apprendre](../apprendre/index.md) explique comment écrire ses propres programmes.

<AccueilCartes cartes={cartes} />

Une carte qui ne répond pas, une pile radio à installer, un accès refusé sous Linux : voir [Préparer et dépanner](../../preparer/index.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/index.md) et [en blocs](../../blocs/demarrer/index.md).
