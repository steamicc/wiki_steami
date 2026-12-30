---
title: Musique et sons
sidebar_position: 3
description: 'Onze projets musicaux en blocs pour la carte STeaMi : mélodies, piano, métronome, code Morse, thérémine et accordeur.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets Tetris -->

export const cartes = [
{
titre: 'La mélodie de Tetris',
texte: 'Une partition écrite note par note, jouée en boucle.',
image: '/img/software/fiches/buzzer.webp',
alt: 'Le dos de la carte STeaMi, avec le buzzer au centre',
lien: '/docs/software/blocs/projets/musique/melodie-tetris',
},
{
titre: 'Envoyer du Morse',
texte: 'A pour un point, B pour un trait.',
image: '/img/software/fiches/morse-international.svg',
alt: 'Tableau du code Morse international',
lien: '/docs/software/blocs/projets/musique/envoyer-du-morse',
},
{
titre: 'Un thérémine',
texte: 'Jouer de la musique sans toucher la carte.',
image: '/img/software/fiches/mouvement.webp',
alt: "La face avant de la carte STeaMi, avec le capteur de distance à droite de l'écran",
lien: '/docs/software/blocs/projets/musique/theremine',
},
{
titre: 'Accordeur',
texte: 'Trouver la note jouée et de combien elle est fausse.',
image: '/img/software/micropython/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/blocs/projets/musique/tuner',
},
{
titre: 'Trois mélodies',
texte: 'Joyeuse, triste ou épique, au choix des boutons.',
image: '/img/software/io/buzzer-v1c.svg',
alt: 'Dessin du dos de la carte STeaMi V1c, centré sur le buzzer rond',
lien: '/docs/software/blocs/projets/musique/melodie',
},
{
titre: 'Un piano à quatre touches',
texte: 'Une note par flèche, une octave de plus avec A.',
image: '/img/software/fiches/bouton.webp',
alt: "La carte STeaMi vue de face, avec l'emplacement de ses boutons",
lien: '/docs/software/blocs/projets/musique/dpad-piano',
},
{
titre: 'Un métronome',
texte: 'Battre la mesure, du plus lent au plus rapide.',
image: '/img/software/blocs/ecrans/metronome.webp',
alt: 'Écran rond de la carte : En marche, 110 bpm et A : arrêt',
lien: '/docs/software/blocs/projets/musique/metronome',
},
{
titre: 'Une mélodie qui accélère',
texte: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut.",
image: '/img/diagrams/roi-de-la-montagne.svg',
alt: 'Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, de plus en plus haut et de plus en plus resserré',
lien: '/docs/software/blocs/projets/musique/roi-de-la-montagne',
},
{
titre: 'Un lecteur de musique',
texte: 'Quatre airs, un par flèche.',
image: '/img/software/blocs/ecrans/musique.webp',
alt: 'Écran rond de la carte : Musique, Choisir, avec la croix',
lien: '/docs/software/blocs/projets/musique/music-player',
},
{
titre: 'Écrire en Morse',
texte: 'Un seul bouton pour les points et les traits.',
image: '/img/software/blocs/ecrans/morse.webp',
alt: 'Écran rond de la carte : Morse, un point et un trait au centre',
lien: '/docs/software/blocs/projets/musique/morse-code',
},
{
titre: 'Écouter du Morse',
texte: 'Une carte joue du Morse, une autre l’entend et écrit le message.',
image: '/img/software/micropython/projets/morse-micro.webp',
alt: 'Écran rond de la carte : trois points, la lettre S en grand et le texte SOS',
lien: '/docs/software/blocs/projets/musique/morse-micro',
},
];

# Musique et sons

Jouer une mélodie ou du piano, battre la mesure, écrire en Morse, faire de la musique sans toucher la carte ou reconnaître une note. Le programme envoyé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Téléverser avec Vittascience](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser) ou [Télécharger avec MakeCode](/docs/software/blocs/outils/makecode/telecharger)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/musique) et [en Arduino](/docs/software/arduino/projets/musique).
