---
title: Premiers montages
sidebar_position: 4
description: 'Brancher des composants sur la carte STeaMi : trois LED, un potentiomètre, une photorésistance et un servomoteur.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Un premier circuit',
texte: "Trois LED sur une plaque d'essai, allumées l'une après l'autre.",
image: '/img/diagrams/montage-feu-tricolore.svg',
alt: 'Schéma du montage : trois LED sur P6, P7 et P8, chacune en série avec une résistance de 330 Ω reliée à GND',
lien: '/docs/software/micropython/apprendre/montages/premier-circuit',
},
{
titre: 'Régler avec un potentiomètre',
texte: "Tourner un bouton pour changer la luminosité d'une LED.",
image: '/img/diagrams/montage-potentiometre.svg',
alt: 'Schéma du montage : un potentiomètre sur P3, une LED et sa résistance sur P10',
lien: '/docs/software/micropython/apprendre/montages/potentiometre',
},
{
titre: 'Mesurer la lumière',
texte: "Une photorésistance, et une LED qui dit s'il fait clair ou sombre.",
image: '/img/diagrams/montage-photoresistance.svg',
alt: 'Schéma du montage : une photorésistance entre 3V3 et P3, une résistance de 10 kΩ entre P3 et GND',
lien: '/docs/software/micropython/apprendre/montages/capteur-lumiere',
},
{
titre: 'Animer un servomoteur',
texte: 'Un bras qui se place à un angle précis.',
image: '/img/diagrams/montage-servomoteur.svg',
alt: 'Schéma du montage : la carte, les modules Jacdac Servo et Power, un servomoteur sur la sortie 1 et un chargeur',
lien: '/docs/software/micropython/apprendre/montages/servomoteur',
ancres: ['pwm-servo-sweep'],
},
];

# Premiers montages

La carte sait déjà faire beaucoup de choses seule. Son **connecteur edge**, la rangée de contacts dorés du bord inférieur, permet de lui ajouter des composants.

Commencer par le premier circuit : il explique la plaque d'essai et le sens d'une LED. Les autres montages s'appuient dessus.

<AccueilCartes cartes={cartes} />

## Avant de brancher

- **Débrancher la carte** du câble USB, et de sa batterie si elle en a une, pour faire ou changer un montage.
- **Ne jamais dépasser 3,3 V** sur une broche de la carte.
- **Ne jamais relier 3V3 et GND** directement : c'est un court-circuit.
- **Relire le montage** fil par fil avant de rebrancher.

Un adaptateur « edge breakout » donne accès à toutes les broches. Les cinq grands contacts percés, 0, 1, 2, 3V et GND, acceptent aussi des pinces crocodile. La page [Connecteur edge](/docs/hardware/main-components/connectors/edge-connector) donne le rôle de chaque broche.
