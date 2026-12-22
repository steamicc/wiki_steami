---
title: Scénarios à plusieurs cartes
sidebar_position: 3
sidebar_label: Réseaux de cartes
description: 'Trois scénarios en MicroPython où des cartes STeaMi forment un réseau par Bluetooth : capteurs, relais et actionneurs.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Scénario 1 : trois cartes',
texte: 'Un capteur, un relais, un actionneur.',
image: '/img/software/micropython/activites/scenario-1-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 114 et I: 0.0 mA",
lien: '/docs/software/micropython/parcours/scenarios/scenario-1',
ancres: ['scenario-1-peripheral-1', 'scenario-1-relay', 'scenario-1-peripheral-2'],
},
{
titre: 'Scénario 2 : deux relais',
texte: "L'information passe par deux relais.",
image: '/img/software/micropython/activites/scenario-2-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 113 et I: 0.0 mA",
lien: '/docs/software/micropython/parcours/scenarios/scenario-2',
ancres: ['scenario-2-peripheral-1', 'scenario-2-relay-1', 'scenario-2-relay-2', 'scenario-2-peripheral-2'],
},
{
titre: 'Scénario 3 : un réseau maillé',
texte: 'Six cartes : trois périphériques et trois relais.',
image: '/img/software/micropython/activites/scenario-3-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P1 au centre",
lien: '/docs/software/micropython/parcours/scenarios/scenario-3',
ancres: ['scenario-3-peripheral-1', 'scenario-3-peripheral-2', 'scenario-3-peripheral-3', 'scenario-3-relay-1', 'scenario-3-relay-2', 'scenario-3-relay-3'],
},
];

<!-- cspell:ignore réannonce activites -->

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son programme. Les annonces sont non connectables et identiques octet pour octet à celles des croquis Arduino : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)) ; les textes à l'écran et de la console sont en français. Pour faire tourner les cartes loin de l'ordinateur, installer chaque programme sur sa carte (voir [Lancer un programme](/docs/software/micropython/projets#lancer-un-programme)).

La distance vaut −1 quand le capteur ne voit rien, et les relais la prennent alors pour « loin ». Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

<AccueilCartes cartes={cartes} />
