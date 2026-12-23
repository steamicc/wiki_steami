---
title: Réaliser un projet
sidebar_position: 4
description: 'Jeux, instruments de mesure, musique, animations et projets à plusieurs cartes en blocs pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore dino activites projets Tetris -->

export const cartes = [
{
titre: 'Jeux et défis',
texte: "Un dé, le jeu de Simon, un quiz, un tir à la corde, Snake et d'autres.",
image: '/img/software/micropython/activites/snake-v1c.webp',
alt: "Écran d'accueil du jeu Serpent rond",
lien: '/docs/software/blocs/projets/jeux',
ancres: ['snake', 'dino-steam', 'tic-tac-toe'],
},
{
titre: 'Instruments de mesure',
texte: 'Une station météo, un niveau à bulle, un détecteur de métaux, un podomètre et d’autres.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: "Sonomètre sur l'écran rond : jauge verte du niveau sonore",
lien: '/docs/software/blocs/projets/instruments',
ancres: ['sound-meter'],
},
{
titre: 'Musique et sons',
texte: 'Des mélodies, un piano, un métronome, un émetteur Morse et un thérémine.',
image: '/img/software/micropython/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/blocs/projets/musique',
ancres: ['tuner'],
},
{
titre: 'Objets et animations',
texte: "Une bougie à souffler, une serrure, un tour de magie, une alarme et un minuteur.",
image: '/img/software/micropython/activites/clap-led-v1c.webp',
alt: "L'écran rond affiche l'état de la lampe et le nombre de claquements",
lien: '/docs/software/blocs/projets/objets',
ancres: ['clap-led'],
},
{
titre: 'À plusieurs cartes',
texte: 'Des cartes qui partagent leur distance par Bluetooth.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/blocs/projets/plusieurs',
},
];

# Réaliser un projet

Des projets complets en blocs, à lancer tels quels puis à transformer. Chaque page montre les blocs à assembler et, dessous, le MicroPython qu'ils produisent.

<AccueilCartes cartes={cartes} />

D'autres projets existent [en MicroPython](../../micropython/projets/index.md) : badge animé, animal virtuel, [simulations](../../micropython/projets/modeles/index.md) et jeux de radio.

## Voir aussi

- La même page [en MicroPython](../../micropython/projets/index.md) et [en Arduino](../../arduino/projets/index.md).
