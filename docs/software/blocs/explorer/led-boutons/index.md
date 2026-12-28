---
title: LED, boutons et pads
sidebar_position: 1
description: Boutons, LED, buzzer, pads et broches de la carte STeaMi avec les blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/micropython/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/blocs/explorer/led-boutons/boutons',
ancres: ['boutons', 'lire-les-sept-boutons', 'les-méthodes', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lexpandeur'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.webp',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/blocs/explorer/led-boutons/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.webp',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/blocs/explorer/led-boutons/pads',
ancres: ['pads-de-lexpandeur', 'les-pads-avec-le-driver-mcp23009e'],
},
];

<!-- cspell:ignore lexpandeur -->

# LED, boutons et pads

Les boutons servent à commander un programme, la LED à montrer son état, et les pads à brancher un montage avec des pinces crocodile. Le [buzzer](/docs/software/blocs/explorer/son/buzzer) et les [broches du connecteur edge](/docs/software/blocs/explorer/broches/connecteur) ont leur page.

<ChoixEditeur />

## Ce qui est sur la carte

<Vittascience>

| Élément                                         | Bloc                                                             | Catégorie                       |
| ----------------------------------------------- | ---------------------------------------------------------------- | ------------------------------- |
| 7 boutons : A, B, Menu et les quatre directions | **le bouton … est appuyé**                                       | Entrées/Sorties › STeaMi        |
| LED rouge, verte et bleue                       | **[LED] allumer la LED …**, **[LED] éteindre la LED …**          | Affichage › STeaMi              |
| Buzzer                                          | **[Buzzer STeaMi] jouer … Hz pendant … ms**                      | Actionneurs › Musique           |
| 4 pads : P24, P25, P28 et P29                   | voir [Pads](/docs/software/blocs/explorer/led-boutons/pads)      | Entrées/Sorties › STeaMi        |
| Broches du connecteur edge : P0 à P16           | voir [Broches](/docs/software/blocs/explorer/broches/connecteur) | Entrées/Sorties › Broches       |
| Console                                         | **écrire dans la console**                                       | Communication › Connexion série |

Les blocs **si … alors** viennent de la catégorie Logique, **attendre** de Entrées/Sorties › Temps. Les quatre flèches du D-PAD se choisissent dans le même menu que A, B et MENU.

</Vittascience>

<MakeCode>

| Élément                                         | Bloc                                                             | Catégorie |
| ----------------------------------------------- | ---------------------------------------------------------------- | --------- |
| 7 boutons : A, B, MENU et les quatre directions | **le bouton … est appuyé**                                       | Boutons   |
| LED rouge, verte et bleue                       | **mettre la LED … à …**, **allumer la LED en …**                 | LED       |
| Buzzer                                          | **jouer … Hz pendant … ms**                                      | Son       |
| 4 pads : P24, P25, P28 et P29                   | voir [Pads](/docs/software/blocs/explorer/led-boutons/pads)      | Pastilles |
| Broches du connecteur edge : P0 à P16           | voir [Broches](/docs/software/blocs/explorer/broches/connecteur) | Broches   |
| Console                                         | **envoyer le texte …**                                           | Données   |

Les blocs **si … alors** viennent de la catégorie Logique, **pause … ms** de Boucles. Les quatre flèches du D-PAD se choisissent dans le même menu que A, B et MENU.

</MakeCode>

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/led-boutons) et [en Arduino](/docs/software/arduino/explorer/led-boutons).
