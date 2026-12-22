---
title: Broches du connecteur edge
sidebar_position: 1
description: 'Lire et commander les broches du connecteur en bas de la carte.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Sortie numérique',
texte: 'Mettre une broche à 0 ou à 3,3 V.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/arduino/explorer/broches/connecteur/sortie-numerique',
ancres: ['sortie-numérique'],
},
{
titre: 'Entrée numérique',
texte: 'Lire un interrupteur branché sur une broche.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/arduino/explorer/broches/connecteur/entree-numerique',
ancres: ['entrée-numérique'],
},
{
titre: 'Entrée analogique',
texte: "Lire une tension, par exemple celle d'un potentiomètre.",
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/arduino/explorer/broches/connecteur/entree-analogique',
ancres: ['entrée-analogique'],
},
{
titre: 'Sortie PWM',
texte: 'Faire varier une luminosité ou une vitesse.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c',
lien: '/docs/software/arduino/explorer/broches/connecteur/pwm',
ancres: ['sortie-pwm'],
},
];

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

Le connecteur edge, au format micro:bit, expose les broches `P0` à `P16` du microcontrôleur, plus P19 et P20 (bus I²C externe). Elles se pilotent par leur nom, `P0`, avec les fonctions habituelles d'Arduino. Leur rôle et la broche du STM32WB55 qui correspond à chacune sont donnés dans [Broches du connecteur edge](/docs/hardware/main-components/connectors/edge-connector). Les anneaux de P0, P1, P2, 3V3 et GND acceptent une pince crocodile ; les autres broches demandent un adaptateur pour connecteur edge.

Quelques broches sont déjà utilisées sur la carte :

- **P5 et P11** sont les broches des boutons A et B (PA7 et PA8), avec leurs résistances de tirage sur la carte : un appui sur le bouton met la broche à 0. Ne pas les utiliser en sortie, ni dans un programme qui utilise `SteamiButtons`.
- **P13, P14 et P15** portent le bus SPI externe, **P19 et P20** le bus I²C externe : voir [Broches et bus](/docs/software/arduino/explorer/broches).

<AccueilCartes cartes={cartes} />
