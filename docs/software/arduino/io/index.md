---
title: Entrées et sorties
sidebar_position: 7
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Boutons et D-PAD',
texte: 'Les sept boutons A, B, MENU et les quatre flèches du D-PAD : lecture, appuis brefs, comptage des tapes.',
image: '/img/software/arduino/jumelles/io-compteur-de-tapes-v1c.webp',
alt: "L'écran rond compte les appuis sur chaque bouton, avec le temps restant",
lien: '/docs/software/arduino/io/boutons',
ancres: ['boutons-et-d-pad', 'attendre-un-appui', 'les-appuis-brefs-entre-deux-appels', 'compter-les-tapes', 'le-d-pad-et-les-callbacks-de-lextenseur', 'avec-le-driver-mcp23009e'],
},
{
titre: 'LEDs',
texte: 'La LED RGB et la LED bleue Bluetooth, avec les programmes pour les allumer et les faire clignoter.',
image: '/img/software/io/leds-v1c.webp',
alt: "La carte STeaMi V1c avec sa LED RGB allumée en jaune et l'écran qui affiche les LED rouge et verte",
lien: '/docs/software/arduino/io/leds',
ancres: ['leds', 'avec-les-broches', 'led-basic-toggle', 'led-blink', 'pwm-servo-sweep'],
},
{
titre: 'Buzzer',
texte: 'Jouer un son ou une mélodie avec le buzzer de la carte.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond, avec des ondes sonores de part et d’autre',
lien: '/docs/software/arduino/io/buzzer',
ancres: ['buzzer'],
},
{
titre: 'Pads',
texte: 'Les quatre pads pour pinces crocodile P24, P25, P28 et P29, en entrée et en sortie.',
image: '/img/software/io/pads-v1c.webp',
alt: "Le haut de la carte STeaMi V1c : les pastilles dorées pour pinces crocodile en arc autour de l'écran",
lien: '/docs/software/arduino/io/pads',
ancres: ['pads', 'les-pads-avec-le-driver-mcp23009e'],
},
{
titre: 'Broches du connecteur edge',
texte: 'Sortie numérique, entrée numérique, entrée analogique et sortie PWM sur le connecteur edge.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés, avec leurs noms imprimés au-dessus',
lien: '/docs/software/arduino/io/broches',
ancres: ['broches-du-connecteur-edge', 'sortie-numérique', 'entrée-numérique', 'entrée-analogique', 'sortie-pwm'],
},
];

<!-- cspell:ignore lextenseur -->

# Entrées et sorties

Les croquis de ces pages, sauf les exemples **Led** et **Pads** de la bibliothèque, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

Cette page présente les entrées et les sorties de la carte : les sept boutons, la LED RGB, le buzzer, les pads pour pinces crocodile de l'extenseur et les broches du connecteur edge, en entrée, en sortie, en entrée analogique et en PWM. Les boutons, les LEDs, le buzzer, les pads et le connecteur edge sont câblés de la même façon sur les trois releases (voir [Révisions de la carte](/docs/hardware/revisions)) : les programmes de ces pages tournent tels quels sur la V1a, la V1b et la V1c. Les noms de broches (`P0`, `LED_RED`, `SPEAKER`…) viennent de la variante STeaMi du cœur STM32duino. Le même contenu existe en [MicroPython](/docs/software/micropython/io).

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-entrees-sorties.svg" width={1000} height={1060} alt="Carte STeaMi V1c. Face avant : boutons A, B et MENU, pavé directionnel D-PAD, LED RGB, pastilles crocodile et connecteur de bord micro:bit. Face arrière, en petit : buzzer." />

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/io) et [en blocs](/docs/software/blocs/io).
- [Premiers programmes](/docs/software/arduino/premiers-programmes) : la LED RGB, les boutons et le buzzer
- [Entrées et sorties en MicroPython](/docs/software/micropython/io) : la page jumelle
- [Communication](/docs/software/arduino/communication) : bus I²C et SPI du connecteur edge, liaisons série
- [Boutons](/docs/hardware/main-components/buttons-audio), [LEDs](/docs/hardware/main-components/leds) et [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector) : le câblage de la carte
