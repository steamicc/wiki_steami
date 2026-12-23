---
title: Jeux et défis
sidebar_position: 1
description: "Sept jeux en blocs pour la carte STeaMi : dé, boule magique, chronomètre à l'aveugle, quiz des tables, Snake, Dino Steam et Puissance 4."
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
];

# Jeux et défis

Quatre petits jeux pour commencer, puis trois plus longs, avec les [blocs Écran](/docs/software/blocs/explorer/ecran) et les [blocs Boutons](/docs/software/blocs/explorer/led-boutons/boutons). Ils existent tous [en MicroPython](/docs/software/micropython/projets/jeux), et les trois plus longs [en Arduino](/docs/software/arduino/projets/jeux).

Snake, Dino Steam et Puissance 4 calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français (« MENU : jouer », « PERDU ! »…). Un appui compte une seule fois, même si le bouton reste enfoncé.

:::note Avant de commencer

- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).
- Snake, Dino Steam et Puissance 4 démarrent sur un écran d'accueil et attendent un appui sur MENU.
- Les quatre petits jeux ont été essayés dans les simulateurs de Vittascience et de STeaMi Python, pas encore sur une carte.

:::

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/jeux) et [en Arduino](/docs/software/arduino/projets/jeux).
- [Écran](/docs/software/blocs/explorer/ecran) : les blocs de dessin, un par un.
- [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons) : les blocs des boutons.
