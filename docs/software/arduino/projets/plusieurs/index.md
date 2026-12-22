---
title: À plusieurs cartes
sidebar_position: 6
description: 'Quatre projets en Arduino où plusieurs cartes STeaMi se parlent par Bluetooth.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Chasse au trésor chaud-froid',
texte: "Une carte cachée, une carte qui dit si l'on s'en approche.",
image: '/img/software/arduino/activites/ble-hot-cold-v1c.webp',
alt: 'Écran rond : le choix du rôle, trésor ou chercheur',
lien: '/docs/software/arduino/projets/plusieurs/ble-hot-cold',
},
{
titre: 'Réseau de cartes qui partagent leur distance',
texte: 'Chaque carte annonce sa mesure et affiche celles des autres.',
image: '/img/software/arduino/activites/ble-steami-adv-v1c.webp',
alt: "Écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/arduino/projets/plusieurs/ble-steami-adv',
},
{
titre: 'Relevé du RSSI dans une salle',
texte: 'Dresser la carte du signal radio, point par point.',
image: '/img/software/arduino/activites/ble-room-mapper-v1c.webp',
alt: 'Écran rond du relevé de la salle',
lien: '/docs/software/arduino/projets/plusieurs/ble-room-mapper',
},
{
titre: 'Positionnement par trilatération',
texte: 'Trouver sa position à partir de trois balises.',
image: '/img/software/arduino/activites/ble-trilateration-v1c.webp',
alt: 'Écran rond de la position calculée',
lien: '/docs/software/arduino/projets/plusieurs/ble-trilateration',
},
];

# À plusieurs cartes

Des programmes où plusieurs cartes se parlent par Bluetooth : une chasse au trésor, un réseau de cartes, le relevé d'une salle et une position calculée. Les mêmes programmes existent en MicroPython, avec les mêmes trames : une classe peut mêler les deux langages. Chaque carte a besoin de sa pile radio (voir [La pile radio](/docs/software/arduino/explorer/radio#la-pile-radio)). Le bouton **Essayer sur la carte** envoie le croquis déjà compilé depuis le navigateur ; il reste sur la carte et repart à chaque démarrage, sur batterie aussi.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/plusieurs) et [en blocs](/docs/software/blocs/projets/plusieurs).
