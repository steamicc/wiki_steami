---
title: Objets et animations
sidebar_position: 4
description: 'Trois objets en Arduino pour la carte STeaMi : une lampe à claquements, une serrure à code et un Tamagotchi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Tamagotchi -->

export const cartes = [
{
titre: 'Interrupteur à claquement',
texte: "Taper dans les mains allume la LED, recommencer l'éteint.",
image: '/img/software/arduino/activites/clap-led-v1c.webp',
alt: "L'écran rond : l'état de la lampe et le nombre de claquements",
lien: '/docs/software/arduino/projets/objets/clap-led',
},
{
titre: 'La serrure à combinaison',
texte: 'Un code secret à saisir au D-PAD.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/arduino/projets/objets/combination-lock',
},
{
titre: 'Le Tamagotchi de la batterie',
texte: 'Une créature à nourrir et à distraire, qui grandit quand la batterie se vide.',
image: '/img/software/micropython/projets/tamagotchi.webp',
alt: "Écran rond : l'animal dit « J'ai faim »",
lien: '/docs/software/arduino/projets/objets/tamagotchi',
},
];

# Objets et animations

La carte devient un objet qui réagit : à un claquement de mains, à un code secret, à l'état de sa batterie.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/objets) et [en blocs](/docs/software/blocs/projets/objets).
