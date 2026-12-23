---
title: 'Simuler et modéliser'
sidebar_position: 5
description: 'Trois modèles scientifiques en blocs pour la carte STeaMi : états de la matière, calcul de pi au hasard et jeu de la vie.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Solide, liquide, gaz',
texte: 'Des particules qui bougent plus quand il fait chaud.',
image: '/img/software/blocs/ecrans/matiere.webp',
alt: 'Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz',
lien: '/docs/software/blocs/projets/modeles/etats-matiere',
},
{
titre: 'Trouver pi au hasard',
texte: 'Lancer des points et compter ceux du disque.',
image: '/img/software/blocs/ecrans/pi.webp',
alt: 'Écran rond de la carte : un carré rempli de points, jaunes dans le disque et bleus dans les coins, et une valeur de pi',
lien: '/docs/software/blocs/projets/modeles/pi-au-hasard',
},
{
titre: 'Le jeu de la vie',
texte: 'Deux règles simples, des formes imprévues.',
image: '/img/software/blocs/ecrans/vie.webp',
alt: 'Écran rond de la carte : des groupes de cellules vertes sur une grille noire',
lien: '/docs/software/blocs/projets/modeles/jeu-de-la-vie',
},
];

# Simuler et modéliser

Un modèle remplace une situation réelle par des règles simples. Il aide à la comprendre, à condition de savoir ce qu'il laisse de côté.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/modeles).
