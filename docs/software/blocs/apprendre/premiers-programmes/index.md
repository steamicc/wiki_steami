---
title: Premiers programmes
sidebar_position: 1
description: "Faire clignoter la LED RGB, lire les boutons, jouer un son, écrire à l'écran et afficher la température avec les blocs de la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Faire clignoter la LED',
texte: 'Rouge, vert, bleu : un premier programme qui se voit.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/blocs/apprendre/premiers-programmes/led',
ancres: ['faire-clignoter-la-led-rgb'],
},
{
titre: 'Lire les boutons',
texte: 'Un duel de réflexes : le premier qui appuie allume sa LED.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/blocs/apprendre/premiers-programmes/boutons',
ancres: ['lire-les-boutons'],
},
{
titre: 'Jouer un son',
texte: 'Une note tant que le bouton est appuyé.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/blocs/apprendre/premiers-programmes/son',
ancres: ['jouer-un-son'],
},
{
titre: "Écrire à l'écran",
texte: 'Un titre, un cœur et une ligne de tirets.',
image: '/img/software/fiches/i10-texte.webp',
alt: 'Écran rond de la STeaMi V1c : Hello World en haut, <3 au centre, une ligne de tirets en bas',
lien: '/docs/software/blocs/apprendre/premiers-programmes/texte',
},
{
titre: "Afficher la température à l'écran",
texte: "Une mesure sur l'écran rond.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "L'écran rond affiche Bonjour et la température",
lien: '/docs/software/blocs/apprendre/premiers-programmes/ecran',
},
];

# Premiers programmes

Cinq programmes, à suivre dans l'ordre. Le premier fait clignoter une LED, le dernier affiche une mesure à l'écran.

Ces programmes fonctionnent de la même façon sur les V1a, V1b et V1c. Ils supposent l'éditeur ouvert et la carte branchée, comme dans le premier essai avec [Vittascience](/docs/software/blocs/demarrer/premier-essai) ou avec [MakeCode](/docs/software/blocs/demarrer/makecode).

Au-dessus de chaque programme, choisir **Vittascience** ou **MakeCode** : la page montre ses blocs et les explique dans cet éditeur. Le bouton **Essayer sur la carte** lance le programme sans ouvrir l'éditeur.

<AccueilCartes cartes={cartes} />

## Étape suivante

[Mesurer avec les capteurs](/docs/software/blocs/apprendre/mesurer) : un thermomètre, un détecteur d'inclinaison et un relevé à ouvrir dans un tableur.
