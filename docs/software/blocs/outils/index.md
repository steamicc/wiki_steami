---
title: Éditeurs de blocs
sidebar_position: 6
description: Choisir entre Vittascience et MakeCode pour programmer la carte STeaMi en blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const editeurs = [
{
titre: 'Vittascience',
texte: 'Des blocs traduits en MicroPython, le langage déjà installé sur la carte.',
image: '/img/software/blocs/vignette-editeur.webp',
alt: 'La palette Capteurs de Vittascience et ses blocs',
lien: '/docs/software/blocs/outils/vittascience',
ancres: ['vue-densemble', 'ouvrir-et-enregistrer-un-projet', 'la-console', 'le-graphique', 'le-panneau-des-variables', 'le-repl', 'les-modes-blocs-mixte-et-code', 'les-fichiers-de-la-carte'],
},
{
titre: 'MakeCode',
texte: 'Des blocs traduits en JavaScript, dans l’éditeur que beaucoup connaissent avec micro:bit.',
image: '/img/software/makecode/vignette-editeur.webp',
alt: 'La carte simulée de MakeCode, ses catégories et un programme',
lien: '/docs/software/blocs/outils/makecode',
},
];

<!-- cspell:ignore densemble editeurs -->

# Éditeurs de blocs

Deux éditeurs assemblent des blocs pour la carte STeaMi. Tous deux s'ouvrent dans le navigateur, sans installation ni compte, et ont une carte simulée.

<AccueilCartes cartes={editeurs} />

## Choisir {#choisir}

|                                 | [Vittascience](https://vittascience.steami.cc/steami/) | [MakeCode](https://makecode.steami.cc/)                   |
| ------------------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| Le programme en texte           | MicroPython                                            | JavaScript                                                |
| Sur la carte                    | s'ajoute à MicroPython                                 | remplace MicroPython et efface les fichiers de la carte   |
| Sans Chrome ni Edge             | le simulateur seulement                                | le simulateur, et le programme copié comme un fichier     |
| Réagir à un bouton, à un seuil  | regarder dans la boucle                                | un bloc **quand …** pour chaque événement                 |
| Les programmes en blocs du wiki | tous                                                   | la plupart                                                |
| À choisir pour                  | passer ensuite à MicroPython                           | retrouver l'éditeur déjà utilisé avec une carte micro:bit |

Ce choix n'engage à rien : la plupart des pages de cette section montrent les deux, et le même projet se refait d'un éditeur à l'autre.

## Changer d'éditeur dans le wiki

Au-dessus des blocs d'une page, choisir **Vittascience** ou **MakeCode**. L'image, les boutons et les explications suivent, et le choix est retenu d'une page à l'autre.

Quand un programme n'existe pas dans MakeCode, la page le dit et montre celui de Vittascience.

## Voir aussi

- [Démarrer](../demarrer/index.md) : un premier programme avec l'un ou l'autre
- [Éditeurs et outils en MicroPython](../../micropython/outils/index.md) : programmer en texte
