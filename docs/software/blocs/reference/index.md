---
title: Référence
sidebar_position: 7
description: 'Les capteurs de la carte STeaMi et leurs blocs.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Les capteurs : classes et composants',
texte: 'Avant de commencer, quel composant répond sur quelle release, calibration.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c et de ses capteurs',
lien: '/docs/software/blocs/reference/capteurs',
},
];

# Référence

Les pages à consulter quand un détail manque. Pour découvrir un composant, commencer par [Explorer la carte](../explorer/index.md).

<AccueilCartes cartes={cartes} />

La [référence commune aux trois langages](../../reference/index.md) décrit la compatibilité des composants et l'interface USB (DAPLink).

## Voir aussi

- La même page [en MicroPython](../../micropython/reference/index.md) et [en Arduino](../../arduino/reference/index.md).
