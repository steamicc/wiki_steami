---
title: Éditeurs de blocs
sidebar_position: 6
description: Choisir entre Vittascience et MakeCode pour programmer la carte STeaMi en blocs, et une page par usage de Vittascience, de l'éditeur à la console.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const ecrire = [
{
titre: 'La fenêtre',
texte: 'Les boutons, les palettes et la console, repérés sur une capture.',
image: '/img/software/blocs/vignette-fenetre.webp',
alt: 'Le coin haut gauche du site, avec ses repères numérotés',
lien: '/docs/software/blocs/outils/fenetre',
ancres: ['vue-densemble'],
},
{
titre: "L'éditeur de blocs",
texte: 'Trouver un bloc et assembler un programme pas à pas.',
image: '/img/software/blocs/vignette-editeur.webp',
alt: 'La palette Capteurs et ses blocs',
lien: '/docs/software/blocs/outils/editeur',
},
{
titre: 'Enregistrer un projet',
texte: "Garder le programme sur l'ordinateur et le rouvrir.",
image: '/img/software/blocs/vignette-projet.webp',
alt: 'Les boutons Ouvrir un projet et Enregistrer le projet',
lien: '/docs/software/blocs/outils/projet',
ancres: ['ouvrir-et-enregistrer-un-projet'],
},
];

export const essayer = [
{
titre: 'Le simulateur',
texte: 'Essayer un programme sans carte et régler les capteurs.',
image: '/img/software/blocs/vignette-simulateur.webp',
alt: 'La carte simulée affiche Bonjour et 20 °C',
lien: '/docs/software/blocs/outils/simulateur',
},
{
titre: 'Téléverser',
texte: 'Envoyer le programme à la carte et installer MicroPython.',
image: '/img/software/blocs/outils-menu-televerser.webp',
alt: 'Le menu de Téléverser',
lien: '/docs/software/blocs/outils/televerser',
},
{
titre: 'Console, graphique et son',
texte: 'Lire ce que la carte écrit, tracer une courbe, suivre les variables.',
image: '/img/software/blocs/outils-graphique.webp',
alt: 'Une courbe dans la console',
lien: '/docs/software/blocs/outils/console',
ancres: ['la-console', 'le-graphique', 'le-panneau-des-variables', 'le-repl'],
},
];

export const approfondir = [
{
titre: 'Blocs, mixte et code',
texte: 'Voir le MicroPython à côté des blocs, et passer de l’un à l’autre.',
image: '/img/software/blocs/vignette-modes.webp',
alt: 'Des blocs et le MicroPython correspondant',
lien: '/docs/software/blocs/outils/modes',
ancres: ['les-modes-blocs-mixte-et-code'],
},
{
titre: 'Les fichiers de la carte',
texte: 'Ouvrir, modifier et importer des fichiers.',
image: '/img/software/blocs/vignette-fichiers.webp',
alt: 'Le panneau Fichiers et la liste des fichiers',
lien: '/docs/software/blocs/outils/fichiers',
ancres: ['les-fichiers-de-la-carte'],
},
{
titre: 'Comment ça fonctionne',
texte: 'Ce qui se passe entre un clic et la carte.',
image: '/img/software/blocs/fonctionnement.svg',
alt: 'Le navigateur, le DAPLink et le microcontrôleur principal',
lien: '/docs/software/blocs/outils/fonctionnement',
},
];

<!-- cspell:ignore densemble -->

# Éditeurs de blocs

Deux éditeurs assemblent des blocs pour la carte STeaMi. Tous deux s'ouvrent dans le navigateur, sans installation ni compte, et ont une carte simulée.

## Choisir {#choisir}

|                                 | [Vittascience](https://vittascience.steami.cc/steami/) | [MakeCode](https://makecode.steami.cc/)                   |
| ------------------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| Le programme en texte           | MicroPython                                            | JavaScript                                                |
| Sur la carte                    | s'ajoute à MicroPython                                 | remplace MicroPython et efface les fichiers de la carte   |
| Les programmes en blocs du wiki | tous                                                   | la plupart                                                |
| À choisir pour                  | passer ensuite à MicroPython                           | retrouver l'éditeur déjà utilisé avec une carte micro:bit |

Pour MakeCode, voir [Utiliser MakeCode](./makecode.md). Le reste de cette page présente Vittascience.

## Commencer avec Vittascience

1. Ouvrir [vittascience.steami.cc](https://vittascience.steami.cc/steami/) avec **Chrome** ou **Edge** sur un ordinateur ([avec un autre navigateur](../demarrer/premier-essai.md#sans-chrome-ni-edge), le simulateur marche, mais la page ne parle pas à la carte).
2. Suivre le [Premier essai pas à pas](../demarrer/premier-essai.md).
3. Ouvrir un programme du wiki avec son lien **Ouvrir dans Vittascience**, et le modifier.

## Écrire le programme

<AccueilCartes cartes={ecrire} />

## L'essayer

<AccueilCartes cartes={essayer} />

## Aller plus loin

<AccueilCartes cartes={approfondir} />

## Voir aussi

- [Dépannage](../../preparer/depannage.md) : carte introuvable ou occupée
- [Éditeurs et outils en MicroPython](../../micropython/outils/index.md) : programmer en texte
