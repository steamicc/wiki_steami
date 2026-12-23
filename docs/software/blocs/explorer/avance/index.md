---
title: Aller plus loin en blocs
sidebar_position: 12
sidebar_label: Aller plus loin
description: Adapter un programme en blocs à la révision de la carte STeaMi, et ce qui demande de passer au MicroPython.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Reconnaître la carte',
texte: 'Savoir si le programme tourne sur une V1a, une V1b ou une V1c.',
image: '/img/software/blocs/carte-version-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : V1c en titre, « distance : oui » en bas",
lien: '/docs/software/blocs/explorer/avance/carte',
},
];

# Aller plus loin en blocs

Un même programme en blocs tourne sur toutes les cartes STeaMi. Il peut aussi demander à la carte quelle version elle est, et s'adapter.

<AccueilCartes cartes={cartes} />

## Ce que les blocs ne font pas

Les timers, les interruptions, la mise en veille et plusieurs tâches à la fois se programment en MicroPython : voir [Mémoire, timers et veille](../../../micropython/explorer/avance/index.md). Pour passer des blocs au texte, lire d'abord [Des blocs au code](../../apprendre/des-blocs-au-code.md).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/avance/index.md) et [en Arduino](../../../arduino/explorer/avance/index.md).
