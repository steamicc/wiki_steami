---
title: Jeux et défis
sidebar_position: 1
description: "Quinze jeux en blocs pour la carte STeaMi : dé, boule magique, Simon, quiz des tables, tir à la corde, Snake et d'autres, du plus court au plus long."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: "Un dé à secouer",
texte: "Secouer la carte lance le dé.",
image: '/img/software/blocs/projets/de.webp',
alt: "Écran rond de la carte : le titre Dé et les six points d'un dé",
lien: '/docs/software/blocs/projets/jeux/de',
},
{
titre: "Une boule magique",
texte: "Poser une question, retourner la carte, lire la réponse.",
image: '/img/software/blocs/projets/boule-magique.webp',
alt: "Écran rond de la carte : La boule dit, puis une réponse au centre",
lien: '/docs/software/blocs/projets/jeux/boule-magique',
},
{
titre: "Sept secondes, pile",
texte: "Arrêter le chronomètre à sept secondes, sans le voir.",
image: '/img/software/blocs/projets/sept-secondes.webp',
alt: "Écran rond de la carte : Trop court, puis 6.95 s au centre et A : rejouer",
lien: '/docs/software/blocs/projets/jeux/sept-secondes',
},
{
titre: "Un quiz des tables de multiplication",
texte: "Dix multiplications, deux réponses, A ou B.",
image: '/img/software/blocs/projets/quiz-tables.webp',
alt: "Écran rond de la carte : 9 x 4, puis A : 36 à gauche et B : 27 à droite",
lien: '/docs/software/blocs/projets/jeux/quiz-tables',
},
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
{
titre: 'Deviner le mot sur son front',
texte: 'Tenir la carte contre son front et faire deviner.',
image: '/img/software/blocs/ecrans/mot.webp',
alt: 'Écran rond de la carte : Fais deviner, puis Cactus',
lien: '/docs/software/blocs/projets/jeux/mot-sur-le-front',
},
{
titre: 'Un tir à la corde',
texte: 'Deux joueurs, deux boutons : le plus rapide gagne.',
image: '/img/software/blocs/ecrans/corde.webp',
alt: 'Écran rond de la carte : une corde entre un rond rouge et un rond bleu, le nœud blanc du côté de B',
lien: '/docs/software/blocs/projets/jeux/tir-a-la-corde',
},
{
titre: 'Le jeu de Simon',
texte: 'Retenir une suite de directions de plus en plus longue.',
image: '/img/software/blocs/ecrans/simon.webp',
alt: 'Écran rond de la carte : Simon, À toi !',
lien: '/docs/software/blocs/projets/jeux/simon',
},
{
titre: 'Un chronomètre de réaction',
texte: "Appuyer le plus vite possible quand GO ! s'affiche.",
image: '/img/software/blocs/ecrans/reaction.webp',
alt: 'Écran rond de la carte : Temps, puis 205 ms',
lien: '/docs/software/blocs/projets/jeux/reaction-timer',
},
{
titre: "La course à l'œuf",
texte: "Avancer sans faire tomber l'œuf, la carte tenue à plat.",
image: '/img/software/blocs/ecrans/oeuf.webp',
alt: 'Écran rond de la carte : un œuf blanc au jaune visible, dans un grand cercle',
lien: '/docs/software/blocs/projets/jeux/oeuf-cuillere',
},
{
titre: 'Pierre, feuille, ciseaux',
texte: 'Jouer contre la carte.',
image: '/img/software/blocs/ecrans/ciseaux.webp',
alt: 'Écran rond de la carte : Pierre à gauche, Feuille au centre, Ciseaux à droite et le score 0 - 0',
lien: '/docs/software/blocs/projets/jeux/pierre-feuille-ciseaux',
},
{
titre: 'Les blocs qui tombent',
texte: 'Remplir des lignes en inclinant la carte.',
image: '/img/software/blocs/ecrans/blocs-tombants.webp',
alt: 'Écran rond de la carte : une grille haute, quelques pièces posées au fond et le score à droite',
lien: '/docs/software/blocs/projets/jeux/falling-blocks',
},
{
titre: 'Le labyrinthe',
texte: 'Incliner la carte pour trouver la sortie.',
image: '/img/software/blocs/ecrans/labyrinthe.webp',
alt: 'Écran rond de la carte : un labyrinthe gris, un carré jaune en haut à gauche et un carré vert en bas à droite',
lien: '/docs/software/blocs/projets/jeux/maze-game',
},
];

# Jeux et défis

Dix petits jeux pour commencer, puis cinq plus longs, avec les [blocs Écran](/docs/software/blocs/explorer/ecran) et les [blocs Boutons](/docs/software/blocs/explorer/led-boutons/boutons). Ils existent tous [en MicroPython](/docs/software/micropython/projets/jeux), et plusieurs [en Arduino](/docs/software/arduino/projets/jeux).

Snake, Dino Steam et Puissance 4 calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français (« MENU : jouer », « PERDU ! »…). Un appui compte une seule fois, même si le bouton reste enfoncé.

:::note Avant de commencer

- Le programme envoyé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Téléverser avec Vittascience](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser) ou [Télécharger avec MakeCode](/docs/software/blocs/outils/makecode/telecharger)).
- Snake, Dino Steam et Puissance 4 démarrent sur un écran d'accueil et attendent un appui sur MENU.

:::

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/jeux) et [en Arduino](/docs/software/arduino/projets/jeux).
- [Écran](/docs/software/blocs/explorer/ecran) : les blocs de dessin, un par un.
- [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons) : les blocs des boutons.
