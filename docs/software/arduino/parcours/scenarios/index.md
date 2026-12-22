---
title: Scénarios à plusieurs cartes
sidebar_position: 3
sidebar_label: Réseaux de cartes
description: 'Trois scénarios en Arduino où des cartes STeaMi forment un réseau par Bluetooth : capteurs, relais et actionneurs.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Scénario 1 : trois cartes',
texte: 'Un capteur, un relais, un actionneur.',
image: '/img/software/arduino/activites/scenario-1-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-1',
ancres: ['scenario-1-peripheral-1', 'scenario-1-relay', 'scenario-1-peripheral-2'],
},
{
titre: 'Scénario 2 : deux relais',
texte: "L'information passe par deux relais.",
image: '/img/software/arduino/activites/scenario-2-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-S, puis Moi : 105 et I: 0.0 mA",
lien: '/docs/software/arduino/parcours/scenarios/scenario-2',
ancres: ['scenario-2-peripheral-1', 'scenario-2-relay-1', 'scenario-2-relay-2', 'scenario-2-peripheral-2'],
},
{
titre: 'Scénario 3 : un réseau maillé',
texte: 'Six cartes : trois périphériques et trois relais.',
image: '/img/software/arduino/activites/scenario-3-peripheral-1-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Périphérique et STeaMi-P1 au centre",
lien: '/docs/software/arduino/parcours/scenarios/scenario-3',
ancres: ['scenario-3-peripheral-1', 'scenario-3-peripheral-2', 'scenario-3-peripheral-3', 'scenario-3-relay-1', 'scenario-3-relay-2', 'scenario-3-relay-3'],
},
];

<!-- cspell:ignore activites réannonce -->

Trois scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son croquis. Les annonces sont non connectables, sans réponse de scan, et identiques octet pour octet à celles des programmes MicroPython : une classe peut mêler des cartes des deux langages dans un même scénario. Chaque carte demande la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)) ; les textes à l'écran et du moniteur série sont en français.

Les six croquis des scénarios 1 et 2 existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. La carte fait la même chose, aux petits écarts près indiqués sous chaque version, et les trames sont identiques : un scénario peut mêler les deux versions, et des cartes en MicroPython ou en blocs. Le scénario 3 n'a que la version complète.

La distance vaut −1 quand le capteur ne voit rien. Les relais des scénarios 1 et 2 et les périphériques du scénario 3 la prennent pour « loin », comme les programmes MicroPython : commande 0 dans le scénario 1, code 2 dans le scénario 2, LED éteinte dans le scénario 3. Les cartes des deux langages se comprennent et réagissent pareil quand le capteur ne voit rien. Le code d'un octet n'a pas le même sens dans les deux premiers scénarios : 0 veut dire « loin » dans le scénario 1 et « proche » dans le scénario 2. Ne pas faire tourner ces deux scénarios à portée l'un de l'autre.

<AccueilCartes cartes={cartes} />
