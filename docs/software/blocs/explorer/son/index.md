---
title: Buzzer et microphone
sidebar_position: 2
description: "Jouer des sons avec le buzzer de la carte STeaMi et mesurer ceux qui l'entourent, en blocs."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Jacdac jacdac Keyestudio I-novmicro -->

export const cartes = [
{
titre: 'Buzzer',
texte: 'Jouer une note, une mélodie, un signal.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond, avec des ondes sonores de part et d’autre',
lien: '/docs/software/blocs/explorer/son/buzzer',
},
{
titre: 'Microphone',
texte: 'Mesurer le niveau sonore et la fréquence dominante.',
image: '/img/software/blocs/microphone-niveau-v1c.webp',
alt: "L'écran rond affiche le niveau sonore",
lien: '/docs/software/blocs/explorer/son/microphone',
},
];

# Buzzer et microphone

La carte produit des sons avec son buzzer et les mesure avec son microphone. Les deux composants sont présents sur les trois releases.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [La mélodie de Tetris](/docs/software/blocs/projets/musique/melodie-tetris), [Sonomètre](/docs/software/blocs/projets/instruments/sound-meter).

## Voir aussi

- [Musique et sons](../../projets/musique/index.md) : des projets avec le buzzer et le microphone.
- La même page [en MicroPython](../../../micropython/explorer/son/index.md) et [en Arduino](../../../arduino/explorer/son/index.md).
