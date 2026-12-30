---
title: MakeCode
sidebar_position: 2
description: 'Programmer la carte STeaMi en blocs ou en JavaScript avec makecode.steami.cc : par où commencer, et une page par usage.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const ecrire = [
{
titre: 'La fenêtre',
texte: 'Les boutons, les catégories et la carte simulée, repérés sur une capture.',
image: '/img/software/makecode/vignette-fenetre.webp',
alt: 'Le haut de la fenêtre, avec ses repères numérotés',
lien: '/docs/software/blocs/outils/makecode/fenetre',
},
{
titre: 'L’éditeur de blocs',
texte: 'Trouver un bloc, le placer, lire son aide.',
image: '/img/software/makecode/vignette-palette.webp',
alt: 'La catégorie Capteurs et ses blocs',
lien: '/docs/software/blocs/outils/makecode/editeur',
},
{
titre: 'Les projets',
texte: 'Retrouver, enregistrer, importer et partager un projet.',
image: '/img/software/makecode/vignette-projets.webp',
alt: 'La page Mes projets',
lien: '/docs/software/blocs/outils/makecode/projets',
ancres: ['garder-un-projet'],
},
];

export const essayer = [
{
titre: 'Le simulateur',
texte: 'Essayer sans carte, régler les capteurs, avancer pas à pas.',
image: '/img/software/makecode/vignette-simulateur.webp',
alt: 'La carte simulée avec trois curseurs',
lien: '/docs/software/blocs/outils/makecode/simulateur',
},
{
titre: 'Plusieurs cartes',
texte: 'Simuler deux cartes qui se parlent par radio, et les montrer en grand.',
image: '/img/software/makecode/vignette-plusieurs-cartes.webp',
alt: 'Deux cartes simulées côte à côte, la LED de celle de droite allumée en vert',
lien: '/docs/software/blocs/outils/makecode/plusieurs-cartes',
},
{
titre: 'Télécharger',
texte: 'Envoyer le programme à la carte, par USB ou comme un fichier.',
image: '/img/software/makecode/menu-telecharger.webp',
alt: 'Le menu du bouton Télécharger',
lien: '/docs/software/blocs/outils/makecode/telecharger',
},
{
titre: 'Données et graphiques',
texte: 'Lire ce que la carte envoie et tracer une courbe.',
image: '/img/software/makecode/vignette-donnees.webp',
alt: 'La courbe de la température',
lien: '/docs/software/blocs/outils/makecode/donnees',
},
];

export const approfondir = [
{
titre: 'Du bloc au JavaScript',
texte: 'Lire et modifier le programme en texte.',
image: '/img/software/makecode/javascript.webp',
alt: 'L’éditeur en mode JavaScript',
lien: '/docs/software/blocs/outils/makecode/javascript',
ancres: ['des-blocs-au-javascript'],
},
{
titre: 'Les extensions',
texte: 'Ajouter les blocs des modules Jacdac.',
image: '/img/software/makecode/vignette-extensions.webp',
alt: 'La liste des extensions Jacdac',
lien: '/docs/software/blocs/outils/makecode/extensions',
},
{
titre: 'Dépannage',
texte: 'Carte introuvable, programme muet, projet perdu.',
image: '/img/diagrams/accueil-depannage.svg',
alt: 'Le schéma des questions à se poser',
lien: '/docs/software/blocs/outils/makecode/depannage',
},
];

# MakeCode

[makecode.steami.cc](https://makecode.steami.cc/) est l'éditeur MakeCode de Microsoft, préparé pour la carte STeaMi. Il s'ouvre dans le navigateur, sans installation ni compte. Pour le comparer à Vittascience, voir [Choisir son éditeur](../index.md#choisir).

## Commencer

1. Ouvrir [makecode.steami.cc](https://makecode.steami.cc/) : la page d'accueil propose un nouveau projet et des exemples.
2. Suivre le [premier essai avec MakeCode](../../demarrer/makecode.md).
3. Sur une page du wiki, choisir **MakeCode** au-dessus des blocs, puis **Ouvrir dans MakeCode** pour modifier le programme.

:::warning[MicroPython est remplacé]

MakeCode écrit son programme à la place de MicroPython et efface les fichiers de la carte. MicroPython se réinstalle en quelques clics : voir [Revenir à MicroPython](../../demarrer/makecode.md#revenir-micropython).

:::

## Écrire le programme

<AccueilCartes cartes={ecrire} />

## L'essayer

<AccueilCartes cartes={essayer} />

## Aller plus loin

<AccueilCartes cartes={approfondir} />

## Les programmes du wiki {#les-programmes-du-wiki}

La plupart des programmes en blocs du wiki existent dans les deux éditeurs. Avec **MakeCode** choisi au-dessus des blocs :

| Bouton ou onglet          | Ce qu'il fait                                                              |
| ------------------------- | -------------------------------------------------------------------------- |
| **Simuler**               | lance le programme sur une carte dessinée, avec un curseur par capteur     |
| **Essayer sur la carte**  | envoie le programme à la carte, à la place de MicroPython (Chrome ou Edge) |
| **Ouvrir dans MakeCode**  | ouvre une copie du programme dans l'éditeur, pour la modifier              |
| **Blocs**, **JavaScript** | montre le même programme sous ses deux formes                              |

## Voir aussi

- [Fiches Let's STEAM du Wiki@LAB](https://wiki.labaixbidouille.com/projets/lets-steam) : quinze fiches d'activités avec MakeCode, à imprimer pour la classe
- [Explorer la carte](../../explorer/index.md) : les blocs de chaque composant
- [CODAL et MakeCode](../../../reference/codal.md) : ce qui se trouve derrière MakeCode
