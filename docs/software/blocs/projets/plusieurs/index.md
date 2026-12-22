---
title: À plusieurs cartes
sidebar_position: 6
description: 'Un projet en blocs où plusieurs cartes STeaMi partagent leur distance par Bluetooth.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Réseau de cartes qui partagent leur distance',
texte: 'Chaque carte annonce sa mesure et affiche celles des autres.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/blocs/projets/plusieurs/ble-steami-adv',
},
];

# À plusieurs cartes

Plusieurs cartes partagent leur distance par Bluetooth. Les annonces ont le même format dans les trois langages : une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino. Chaque carte a besoin de sa pile radio (voir [La pile radio](/docs/software/blocs/explorer/radio#la-pile-radio)). Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/plusieurs) et [en Arduino](/docs/software/arduino/projets/plusieurs).
