---
title: 'Jeux et défis'
sidebar_position: 1
description: 'Seize jeux en MicroPython pour la carte STeaMi : dé, quiz, tir à la corde, Simon, Snake, Dino Steam, Puissance 4 et jeux à incliner.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Tetris -->

export const cartes = [
{
titre: 'Un dé à secouer',
texte: "Secouer la carte lance un ou deux dés, et l'écran compte les totaux.",
image: '/img/software/micropython/projets/de.webp',
alt: 'Écran rond : deux dés blancs et leur total',
lien: '/docs/software/micropython/projets/jeux/de',
},
{
titre: 'Pierre, feuille, ciseaux',
texte: 'Jouer contre la carte, ou à deux cartes par radio.',
image: '/img/software/micropython/projets/pierre-feuille-ciseaux.webp',
alt: 'Écran rond pendant une manche de pierre, feuille, ciseaux',
lien: '/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux',
},
{
titre: 'Une boule magique',
texte: 'Poser une question, retourner la carte, lire la réponse.',
image: '/img/software/micropython/projets/boule-magique.webp',
alt: 'Écran rond : la réponse de la boule magique',
lien: '/docs/software/micropython/projets/jeux/boule-magique',
},
{
titre: 'Un quiz des tables de multiplication',
texte: 'Deux réponses, A ou B, contre la montre.',
image: '/img/software/micropython/projets/quiz-tables.webp',
alt: 'Écran rond : une multiplication et deux réponses, A et B',
lien: '/docs/software/micropython/projets/jeux/quiz-tables',
},
{
titre: 'Sept secondes, pile',
texte: 'Arrêter le chronomètre à sept secondes, sans le voir.',
image: '/img/software/micropython/projets/sept-secondes.webp',
alt: 'Écran rond du jeu des sept secondes',
lien: '/docs/software/micropython/projets/jeux/sept-secondes',
},
{
titre: 'Un tir à la corde à deux',
texte: 'Deux joueurs, deux boutons : le plus rapide tire la corde.',
image: '/img/software/micropython/projets/tir-a-la-corde.webp',
alt: 'Écran rond : la corde et son repère entre les deux joueurs',
lien: '/docs/software/micropython/projets/jeux/tir-a-la-corde',
},
{
titre: "La course à l'œuf",
texte: "Avancer sans faire tomber l'œuf, la carte tenue à plat.",
image: '/img/software/micropython/projets/oeuf-cuillere.webp',
alt: "Écran rond : l'œuf dans sa cuillère",
lien: '/docs/software/micropython/projets/jeux/oeuf-cuillere',
},
{
titre: 'Deviner le mot sur son front',
texte: 'La carte sur le front, les autres font deviner le mot.',
image: '/img/software/micropython/projets/mot-sur-le-front.webp',
alt: 'Écran rond : le mot à faire deviner',
lien: '/docs/software/micropython/projets/jeux/mot-sur-le-front',
},
{
titre: 'Le chronomètre de réaction',
texte: "Appuyer dès que GO ! s'écrit dans la console : combien de millisecondes ?",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/micropython/projets/jeux/reaction-timer',
},
{
titre: 'Le jeu de réflexes',
texte: 'Pencher, appuyer ou couvrir : obéir le plus vite possible, dix fois de suite.',
image: '/img/software/micropython/projets/reflexes.webp',
alt: 'Écran rond : APPUYER, une flèche verte vers le bas',
lien: '/docs/software/micropython/projets/jeux/reflexes',
},
{
titre: 'Le jeu de Simon',
texte: "Répéter au D-PAD une suite de directions qui s'allonge.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/micropython/projets/jeux/simon',
},
{
titre: 'Snake',
texte: 'Le serpent grandit dans un écran rond, sans coins où se cacher.',
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: 'Écran d’accueil du jeu Serpent rond',
lien: '/docs/software/micropython/projets/jeux/snake',
},
{
titre: 'Dino Steam',
texte: 'Une course sans fin : sauter au-dessus des cactus.',
image: '/img/software/arduino/activites/dino-steam-partie-v1c.webp',
alt: 'Une partie de Dino Steam : le personnage saute, un cactus arrive par la droite',
lien: '/docs/software/micropython/projets/jeux/dino-steam',
},
{
titre: 'Puissance 4',
texte: 'Aligner quatre jetons, à deux sur la même carte.',
image: '/img/software/micropython/activites/tic-tac-toe-v1c.webp',
alt: 'Écran rond du jeu Puissance 4',
lien: '/docs/software/micropython/projets/jeux/tic-tac-toe',
},
{
titre: 'Les blocs qui tombent',
texte: 'Pencher pour déplacer, secouer pour tourner : un Tetris à incliner.',
image: '/img/software/micropython/projets/falling-blocks.webp',
alt: "Écran d'accueil du jeu Blocs tombants, avec les commandes",
lien: '/docs/software/micropython/projets/jeux/falling-blocks',
},
{
titre: 'Le labyrinthe à incliner',
texte: 'Pencher la carte pour trouver la sortie, au plus court.',
image: '/img/software/micropython/projets/maze-game.webp',
alt: 'Écran rond : un labyrinthe, le joueur en haut à gauche',
lien: '/docs/software/micropython/projets/jeux/maze-game',
},
];

# Jeux et défis

Seul, à deux sur la même carte ou en groupe : des jeux à lancer tels quels, puis à transformer. Le tir à la corde et le mot sur le front se jouent bien loin de l'ordinateur, la carte sur batterie.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/projets/jeux) et [en blocs](/docs/software/blocs/projets/jeux).
