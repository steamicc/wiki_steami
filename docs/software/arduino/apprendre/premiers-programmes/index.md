---
title: Premiers programmes
sidebar_position: 1
description: "Faire clignoter la LED RGB, lire les boutons, jouer un son, écrire à l'écran et afficher la température en Arduino sur la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Faire clignoter la LED',
texte: 'Rouge, vert, bleu : un premier programme qui se voit.',
image: '/img/software/io/leds-v1c.webp',
alt: 'La carte STeaMi V1c avec sa LED allumée en jaune',
lien: '/docs/software/arduino/apprendre/premiers-programmes/led',
ancres: ['faire-clignoter-la-led-rgb'],
},
{
titre: 'Lire les boutons',
texte: 'Un duel de réflexes : le premier qui appuie allume sa LED.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/arduino/apprendre/premiers-programmes/boutons',
ancres: ['lire-les-boutons'],
},
{
titre: 'Jouer un son',
texte: 'Une note tant que le bouton est appuyé.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/arduino/apprendre/premiers-programmes/son',
ancres: ['jouer-un-son'],
},
{
titre: "Écrire à l'écran",
texte: 'Un titre, un cœur et une ligne de tirets.',
image: '/img/software/fiches/i10-texte.webp',
alt: 'Écran rond de la STeaMi V1c : Hello World en haut, <3 au centre, une ligne de tirets en bas',
lien: '/docs/software/arduino/apprendre/premiers-programmes/texte',
},
{
titre: "Afficher la température à l'écran",
texte: "Une mesure sur l'écran rond.",
image: '/img/software/blocs/premier-programme-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre",
lien: '/docs/software/arduino/apprendre/premiers-programmes/ecran',
ancres: ['afficher-la-température-à-lécran'],
},
];

<!-- cspell:ignore lécran -->

# Premiers programmes

Cinq programmes, appelés **croquis** en Arduino, à suivre dans l'ordre. Le premier fait clignoter une LED, le dernier affiche une mesure à l'écran.

Ces croquis fonctionnent de la même façon sur les V1a, V1b et V1c. Le bouton **Essayer sur la carte** les envoie déjà compilés. Pour les modifier, installer d'abord l'Arduino IDE et la bibliothèque STeaMi (voir [Installation](/docs/software/arduino/demarrer/installation)).

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), sous licence GPL-3.0.

<AccueilCartes cartes={cartes} />

## Étape suivante

[Mesurer avec les capteurs](/docs/software/arduino/apprendre/mesurer) : un thermomètre, un détecteur d'inclinaison et un relevé à ouvrir dans un tableur.
