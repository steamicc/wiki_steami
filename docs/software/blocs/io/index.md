---
title: Entrées et sorties
sidebar_position: 7
description: Boutons, LED, buzzer, pads et broches de la carte STeaMi avec les blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/blocs/io/boutons',
ancres: ['boutons', 'lire-les-sept-boutons', 'les-méthodes', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lexpandeur'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.webp',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/blocs/io/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Buzzer',
texte: 'Jouer un son ou une mélodie avec le buzzer de la carte.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond, avec des ondes sonores de part et d’autre',
lien: '/docs/software/blocs/io/buzzer',
ancres: ['buzzer'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.webp',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/blocs/io/pads',
ancres: ['pads-de-lexpandeur', 'les-pads-avec-le-driver-mcp23009e'],
},
{
titre: 'Broches du connecteur edge',
texte: 'Sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés, avec leurs noms imprimés au-dessus',
lien: '/docs/software/blocs/io/broches',
ancres: ['broches-du-connecteur-edge', 'sortie-numérique', 'entrée-numérique', 'entrée-analogique', 'sortie-pwm'],
},
];

<!-- cspell:ignore lexpandeur -->

# Entrées et sorties en blocs

## Ce qui est sur la carte

| Élément                                         | Blocs                     |
| ----------------------------------------------- | ------------------------- |
| 7 boutons : A, B, Menu et les quatre directions | Entrées/Sorties › STeaMi  |
| LED rouge, verte et bleue                       | Affichage › STeaMi        |
| Buzzer                                          | Actionneurs › Musique     |
| 4 pads : P24, P25, P28 et P29                   | Entrées/Sorties › STeaMi  |
| Broches du connecteur edge : P0 à P16           | Entrées/Sorties › Broches |

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/io) et [en Arduino](/docs/software/arduino/io).
- [Entrées et sorties en MicroPython](/docs/software/micropython/io) : les boutons, la LED, le buzzer, les pads et les broches en détail.
