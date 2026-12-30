---
title: Référence
sidebar_position: 7
description: 'Classes, pilotes, conventions et exemples de la bibliothèque de la carte STeaMi en MicroPython.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Les capteurs : classes et composants',
texte: 'Avant de commencer, quel composant répond sur quelle release, calibration.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c et de ses capteurs',
lien: '/docs/software/micropython/reference/capteurs',
},
{
titre: 'Pilotes bas niveau',
texte: 'Un pilote par composant : ses classes, ses exemples et son API.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "La carte STeaMi V1c vue de dessus : l'écran rond, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/micropython/reference/pilotes',
},
{
titre: 'Exemples de la bibliothèque',
texte: 'Les exemples de chaque pilote, expliqués un par un et à essayer sur la carte.',
image: '/img/software/micropython/essayer-micropython-05-console.webp',
alt: "Un exemple du wiki en cours d'exécution",
lien: '/docs/software/micropython/reference/exemples',
},
{
titre: "Conventions de l'API",
texte: 'Les règles de nommage communes à tous les pilotes.',
image: '/img/diagrams/architecture-v1c.svg',
alt: "Schéma de l'architecture de la V1c",
lien: '/docs/software/micropython/reference/conventions',
},
{
titre: "L'écran et ses maquettes",
texte: 'Ce que dessine chaque widget, à côté de la maquette dont il part.',
image: '/img/software/micropython/jumelles/ecran-jauge-v1c.webp',
alt: 'Une jauge ronde sur l’écran de la V1c',
lien: '/docs/software/micropython/reference/ecran-et-maquettes',
},
];

# Référence

Les pages à consulter quand un détail manque. Pour découvrir un composant, commencer par [Explorer la carte](../explorer/index.md).

<AccueilCartes cartes={cartes} />

La [référence commune aux trois langages](../../reference/index.md) décrit la compatibilité des composants et l'interface USB (DAPLink).

## Voir aussi

- La même page [en Arduino](../../arduino/reference/index.md) et [en blocs](../../blocs/reference/index.md).
