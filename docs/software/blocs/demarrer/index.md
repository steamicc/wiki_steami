---
title: Démarrer
sidebar_position: 1
description: 'Préparer la carte STeaMi et lancer un premier programme en blocs.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Installation',
texte: 'Brancher la carte et laisser le site installer MicroPython.',
image: '/img/software/blocs/choix-port.webp',
alt: 'La fenêtre du navigateur qui demande de choisir la carte',
lien: '/docs/software/blocs/demarrer/installation',
},
{
titre: 'Premier essai pas à pas',
texte: "Envoyer un premier programme sur la carte et lire ce qu'il affiche.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche le résultat du premier programme en blocs",
lien: '/docs/software/blocs/demarrer/premier-essai',
},
{
titre: 'Premier essai avec MakeCode',
texte: "Le même programme avec l'autre éditeur de blocs, sans carte pour commencer.",
image: '/img/software/makecode/vignette.webp',
alt: 'Les catégories et les blocs de MakeCode',
lien: '/docs/software/blocs/demarrer/makecode',
},
];

# Démarrer

Deux pages pour passer de la carte sortie de sa boîte à un premier programme en blocs avec Vittascience, et une pour le faire avec MakeCode. Ensuite, [Apprendre](../apprendre/index.md) explique comment écrire ses propres programmes.

<AccueilCartes cartes={cartes} />

Une carte qui ne répond pas, une pile radio à installer, un accès refusé sous Linux : voir [Préparer et dépanner](../../preparer/index.md).

## Voir aussi

- La même page [en MicroPython](../../micropython/demarrer/index.md) et [en Arduino](../../arduino/demarrer/index.md).
