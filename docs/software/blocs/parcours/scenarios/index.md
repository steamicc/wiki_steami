---
title: Réseaux de cartes
sidebar_position: 3
description: 'Deux scénarios en blocs où des cartes STeaMi forment une chaîne : capteur, relais et actionneur.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Scénario 1 : trois cartes',
texte: 'Un capteur, un relais, un actionneur.',
image: '/img/software/micropython/activites/scenario-1-relay-v1c.webp',
alt: "Écran d'une carte relais",
lien: '/docs/software/blocs/parcours/scenarios/scenario-1',
ancres: ['scenario-1'],
},
{
titre: 'Scénario 2 : deux relais',
texte: "L'information passe par deux relais.",
image: '/img/software/micropython/activites/scenario-2-relay-1-v1c.webp',
alt: "Écran d'une carte relais",
lien: '/docs/software/blocs/parcours/scenarios/scenario-2',
ancres: ['scenario-2'],
},
];

<!-- cspell:ignore activites réannonce réannoncé -->

# Réseaux de cartes

Deux scénarios Bluetooth où chaque carte tient un rôle : un capteur mesure une distance, des relais la transmettent, un actionneur allume une LED. Chaque rôle a son programme. Chaque carte a besoin de sa pile radio (voir [La pile radio](/docs/software/blocs/explorer/radio#la-pile-radio)). Envoyer chaque programme sur sa carte, puis débrancher les cartes.

<ChoixEditeur />

<Vittascience>

Sans deuxième carte, voir [Essayer sans deuxième carte](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

</Vittascience>

<MakeCode>

Sans carte, la [page à deux éditeurs](/docs/software/blocs/outils/makecode/plusieurs-cartes#deux-editeurs) simule deux rôles à la fois, par exemple [le capteur et le relais du scénario 1](https://makecode.steami.cc/multi#example:/examples/activites-scenario-1-peripheral-1:|:example:/examples/activites-scenario-1-relay). Un scénario complet demande de vraies cartes.

</MakeCode>

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/parcours/scenarios) et [en Arduino](/docs/software/arduino/parcours/scenarios).
