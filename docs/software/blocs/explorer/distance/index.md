---
title: Distance
sidebar_position: 5
description: Mesurer une distance et détecter un objet proche avec le capteur de temps de vol de la carte STeaMi, en blocs.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Mesurer la distance',
texte: "La distance de l'objet le plus proche, en millimètres ou en centimètres.",
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Distance en titre, 128 mm au centre",
lien: '/docs/software/blocs/explorer/distance/mesurer',
ancres: ['mesurer-la-distance'],
},
{
titre: 'Détecter un objet proche',
texte: "Savoir si un objet est là, sans s'occuper de la distance.",
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/blocs/explorer/distance/proximite',
ancres: ['mesurer-la-proximité'],
},
];

# Distance : capteur de temps de vol

Le capteur envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir : il donne la distance de l'objet qui lui fait face, jusqu'à environ 4 m.

| Bloc (Capteurs › STeaMi)            | Ce qu'il donne                                                 |
| ----------------------------------- | -------------------------------------------------------------- |
| **[VL53L1X] distance (…)**          | la distance, dans l'unité choisie : mm, cm ou m                |
| **[VL53L1X] objet à moins de … mm** | vrai quand un objet est plus près que le seuil, 255 mm au plus |

<AccueilCartes cartes={cartes} />

## Avec le pilote VL53L1X

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote VL53L1X donne accès à ce qu'elle ne propose pas, comme le statut de chaque mesure. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote VL53L1X](/docs/software/micropython/explorer/distance/pilote).

**En faire un projet** : [Un thérémine](/docs/software/blocs/projets/musique/theremine).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/distance) et [en Arduino](/docs/software/arduino/explorer/distance).
