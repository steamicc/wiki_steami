---
title: Référence
sidebar_position: 7
description: 'Classes, pilotes, conventions et exemples de la bibliothèque de la carte STeaMi en Arduino.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Les capteurs : classes et composants',
texte: 'Avant de commencer, quel composant répond sur quelle release, calibration.',
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: 'Schéma du bus I2C interne de la V1c et de ses capteurs',
lien: '/docs/software/arduino/reference/capteurs',
},
{
titre: 'Pilotes bas niveau',
texte: 'Un pilote par composant : ses classes, ses exemples et son API.',
image: '/img/software/carte-v1c-dessus.webp',
alt: "La carte STeaMi V1c vue de dessus : l'écran rond, la LED RGB, les boutons A, B et Menu, le D-PAD et le connecteur edge",
lien: '/docs/software/arduino/reference/pilotes',
},
{
titre: 'La bibliothèque STeaMi',
texte: "L'installer sans Internet, et mettre à jour un programme écrit avec les anciens noms.",
image: '/img/software/arduino/bibliotheques-03-exemples.webp',
alt: "Le menu des exemples de la bibliothèque STeaMi dans l'Arduino IDE",
lien: '/docs/software/arduino/reference/bibliotheque',
},
{
titre: 'Exemples de la bibliothèque',
texte: 'Les exemples de chaque pilote, expliqués un par un et à essayer sur la carte.',
image: '/img/software/arduino/essayer-exemple-04-console.webp',
alt: 'Un exemple du wiki envoyé sur la carte',
lien: '/docs/software/arduino/reference/exemples',
},
{
titre: "Conventions de l'API",
texte: 'Les règles de nommage communes à tous les pilotes.',
image: '/img/diagrams/architecture-v1c.svg',
alt: "Schéma de l'architecture de la V1c",
lien: '/docs/software/arduino/reference/conventions',
},
{
titre: 'Développer les drivers',
texte: 'Modifier les pilotes ou en écrire de nouveaux, avec PlatformIO.',
image: '/img/diagrams/liaisons-mcu-v1c.svg',
alt: 'Schéma des liaisons du microcontrôleur de la V1c',
lien: '/docs/software/arduino/reference/contribuer',
},
];

# Référence

Les pages à consulter quand un détail manque. Pour découvrir un composant, commencer par [Explorer la carte](../explorer/index.md).

<AccueilCartes cartes={cartes} />

La [référence commune aux trois langages](../../reference/index.md) décrit la compatibilité des composants et l'interface USB (DAPLink).

## Voir aussi

- La même page [en MicroPython](../../micropython/reference/index.md) et [en blocs](../../blocs/reference/index.md).
