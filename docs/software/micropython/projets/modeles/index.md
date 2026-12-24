---
title: 'Simuler et modéliser'
sidebar_position: 5
description: 'Trois modèles scientifiques en MicroPython pour la carte STeaMi : états de la matière, calcul de pi au hasard et jeu de la vie.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Solide, liquide, gaz',
texte: 'Des particules qui bougent plus quand il fait chaud.',
image: '/img/software/micropython/projets/etats-matiere.webp',
alt: 'Écran rond : les particules du modèle',
lien: '/docs/software/micropython/projets/modeles/etats-matiere',
},
{
titre: 'Trouver pi au hasard',
texte: 'Lancer des points et compter ceux du disque.',
image: '/img/software/micropython/projets/pi-au-hasard.webp',
alt: 'Écran rond : des points jaunes dans un disque et bleus autour',
lien: '/docs/software/micropython/projets/modeles/pi-au-hasard',
},
{
titre: 'Le jeu de la vie',
texte: 'Deux règles simples, des formes imprévues.',
image: '/img/software/micropython/projets/jeu-de-la-vie.webp',
alt: 'Écran rond : les cellules du jeu de la vie',
lien: '/docs/software/micropython/projets/modeles/jeu-de-la-vie',
},
];

# Simuler et modéliser

Un modèle remplace une situation réelle par des règles simples. Il aide à la comprendre, à condition de savoir ce qu'il laisse de côté.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/projets/modeles) et [en blocs](/docs/software/blocs/projets/modeles).
