---
title: Jeux et défis
sidebar_position: 1
description: 'Sept jeux en Arduino pour la carte STeaMi : réflexes, Simon, Snake, Dino Steam, Puissance 4, blocs qui tombent et labyrinthe à incliner.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Tetris -->

export const cartes = [
{
titre: 'Le chronomètre de réaction',
texte: "Appuyer dès que la LED s'allume : combien de millisecondes ?",
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/arduino/projets/jeux/reaction-timer',
},
{
titre: 'Le jeu de Simon',
texte: "Répéter au D-PAD une suite de couleurs qui s'allonge.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/arduino/projets/jeux/simon',
},
{
titre: 'Snake',
texte: 'Le serpent grandit dans un écran rond, sans coins où se cacher.',
image: '/img/software/arduino/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu Serpent rond',
lien: '/docs/software/arduino/projets/jeux/snake',
},
{
titre: 'Dino Steam',
texte: 'Une course sans fin : sauter au-dessus des cactus.',
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/arduino/projets/jeux/dino-steam',
},
{
titre: 'Puissance 4',
texte: 'Aligner quatre jetons, à deux sur la même carte.',
image: '/img/software/arduino/activites/tic-tac-toe-v1c.webp',
alt: 'Écran rond du jeu Puissance 4',
lien: '/docs/software/arduino/projets/jeux/tic-tac-toe',
},
{
titre: 'Les blocs qui tombent',
texte: 'Pencher pour déplacer, secouer pour tourner : un Tetris à incliner.',
image: '/img/software/micropython/projets/falling-blocks.webp',
alt: "Écran d'accueil du jeu Blocs tombants, avec les commandes",
lien: '/docs/software/arduino/projets/jeux/falling-blocks',
},
{
titre: 'Le labyrinthe à incliner',
texte: 'Pencher la carte pour trouver la sortie, au plus court.',
image: '/img/software/micropython/projets/maze-game.webp',
alt: 'Écran rond : un labyrinthe, le joueur en haut à gauche',
lien: '/docs/software/arduino/projets/jeux/maze-game',
},
];

# Jeux et défis

Des jeux de réflexes, de mémoire et d'adresse, avec l'écran, les boutons et l'accéléromètre de la carte. Les textes à l'écran sont en français, et le même jeu tourne sur les trois releases.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/jeux) et [en blocs](/docs/software/blocs/projets/jeux).
