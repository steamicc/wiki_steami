---
title: Mesurer avec les capteurs
sidebar_position: 3
description: "Trois programmes pour mesurer avec les capteurs de la carte STeaMi : la température, l'inclinaison et un relevé à ouvrir dans un tableur."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un thermomètre très lisible',
texte: 'Une jauge, un grand nombre et un message de confort.',
image: '/img/software/arduino/steami-board-screen-temperature.webp',
alt: "Écran rond d'une V1c : le titre Temperature, puis 27.0 °C au centre",
lien: '/docs/software/micropython/apprendre/mesurer/thermometre',
},
{
titre: "Mesurer l'inclinaison",
texte: 'Savoir dans quel sens la carte est tenue, et biper quand elle est secouée.',
image: '/img/software/fiches/accelerometre.webp',
alt: "Le dos de la carte STeaMi, avec l'emplacement de l'accéléromètre",
lien: '/docs/software/micropython/apprendre/mesurer/inclinaison',
},
{
titre: 'Collecter des données',
texte: 'Un relevé toutes les 10 secondes, puis une courbe dans un tableur.',
image: '/img/software/fiches/i15-mesure.webp',
alt: 'Écran rond de la STeaMi V1c : le titre Mesure 1, 25.6 °C au centre, puis 1002.8 hPa et 23.4 % en bas',
lien: '/docs/software/micropython/apprendre/mesurer/collecter-donnees',
},
];

# Mesurer avec les capteurs

Un capteur transforme une grandeur physique, comme le chaud ou le mouvement, en un nombre que le programme peut utiliser. Ceux de ces pages sont déjà soudés sur la carte : il n'y a rien à brancher.

Les trois programmes se suivent. Le premier affiche une mesure de façon lisible. Le deuxième réagit à un seuil. Le troisième garde les mesures pour les étudier ensuite.

<AccueilCartes cartes={cartes} />

## Étapes suivantes

- [Premiers montages](/docs/software/micropython/apprendre/montages) : ajouter un capteur ou un moteur sur le connecteur de la carte.
- [Explorer la carte](/docs/software/micropython/explorer) : tous les capteurs, un par un.
