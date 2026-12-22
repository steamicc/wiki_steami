---
title: Musique et sons
sidebar_position: 3
description: 'Six projets musicaux en Arduino pour la carte STeaMi : mélodies, accordeur, piano, lecteur de musique et décodeur Morse.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Trois mélodies',
texte: 'Joyeuse, triste ou épique, au choix des boutons A, B et MENU.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/arduino/projets/musique/melodie',
},
{
titre: 'Une mélodie qui accélère',
texte: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut.",
image: '/img/diagrams/roi-de-la-montagne.svg',
alt: 'Hauteur des notes au fil du temps : le même dessin revient trois fois, plus haut et plus serré',
lien: '/docs/software/arduino/projets/musique/roi-de-la-montagne',
},
{
titre: 'Accordeur',
texte: 'Trouver la note jouée et de combien elle est fausse.',
image: '/img/software/arduino/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/arduino/projets/musique/tuner',
},
{
titre: 'Le piano au D-PAD',
texte: "Une note par direction, jouée tant qu'elle est tenue.",
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/arduino/projets/musique/dpad-piano',
},
{
titre: 'Le lecteur de musique',
texte: 'Choisir une des quatre mélodies avec le D-PAD.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/arduino/projets/musique/music-player',
},
{
titre: 'Le décodeur Morse',
texte: 'Un appui court, un appui long : la carte écrit la lettre.',
image: '/img/software/carte-v1c-dessus.webp',
alt: 'La carte STeaMi V1c vue de dessus, avec son D-PAD',
lien: '/docs/software/arduino/projets/musique/morse-code',
},
];

# Musique et sons

Jouer des mélodies, accorder un instrument ou décoder du Morse, avec le buzzer, les boutons et le microphone de la carte.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/musique) et [en blocs](/docs/software/blocs/projets/musique).
