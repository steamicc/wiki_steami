---
title: Jeux et défis
sidebar_position: 1
description: "Trois jeux en blocs pour l'écran rond de la carte STeaMi et ses boutons : Snake, Dino Steam et Puissance 4."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Snake',
texte: 'Le serpent grandit dans un écran rond, sans coins où se cacher.',
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu Serpent rond',
lien: '/docs/software/blocs/projets/jeux/snake',
},
{
titre: 'Dino Steam',
texte: 'Une course sans fin : sauter au-dessus des cactus.',
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/blocs/projets/jeux/dino-steam',
},
{
titre: 'Puissance 4',
texte: 'Aligner quatre jetons, à deux sur la même carte.',
image: '/img/software/micropython/activites/tic-tac-toe-v1c.webp',
alt: 'Écran rond du jeu Puissance 4',
lien: '/docs/software/blocs/projets/jeux/tic-tac-toe',
},
];

# Jeux et défis

Trois jeux à l'écran et aux boutons A, B et MENU, avec les [blocs Écran](/docs/software/blocs/explorer/ecran) et les [blocs Boutons](/docs/software/blocs/explorer/led-boutons/boutons). Ils existent aussi [en MicroPython](/docs/software/micropython/projets/jeux) et [en Arduino](/docs/software/arduino/projets/jeux).

Les jeux calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français (« MENU : jouer », « PERDU ! »…). Un appui compte une seule fois, même si le bouton reste enfoncé.

:::note Avant de commencer

- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).
- Chaque jeu démarre sur un écran d'accueil et attend un appui sur MENU.

:::

<AccueilCartes cartes={cartes} />

## Voir aussi

- Les mêmes jeux [en MicroPython](/docs/software/micropython/projets/jeux) et [en Arduino](/docs/software/arduino/projets/jeux).
- [Écran](/docs/software/blocs/explorer/ecran) : les blocs de dessin, un par un.
- [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons) : les blocs des boutons.
