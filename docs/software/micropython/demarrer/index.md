---
title: Démarrer
sidebar_position: 1
description: 'Préparer la carte STeaMi et lancer un premier programme en MicroPython.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Installation',
texte: "Installer MicroPython sur la carte et choisir l'éditeur qui convient.",
image: '/img/software/preparer-cartes-03-prete.webp',
alt: 'La page Préparer les cartes après une installation réussie',
lien: '/docs/software/micropython/demarrer/installation',
},
{
titre: 'Premier essai pas à pas',
texte: "Envoyer un premier programme sur la carte et lire ce qu'il affiche.",
image: '/img/software/micropython/essayer-micropython-05-console.webp',
alt: "Un exemple du wiki en cours d'exécution : son code et, dessous, les mesures affichées par la console",
lien: '/docs/software/micropython/demarrer/premier-essai',
},
];

# Démarrer

Deux pages pour passer de la carte sortie de sa boîte à un premier programme en MicroPython. Ensuite, [Apprendre](../apprendre/index.md) explique comment écrire ses propres programmes.

<AccueilCartes cartes={cartes} />

Une carte qui ne répond pas, une pile radio à installer, un accès refusé sous Linux : voir [Préparer et dépanner](../../preparer/index.md).

## Voir aussi

- La même page [en Arduino](../../arduino/demarrer/index.md) et [en blocs](../../blocs/demarrer/index.md).
