---
title: Musique et sons
sidebar_position: 3
description: 'Quatre projets musicaux en blocs pour la carte STeaMi : la mélodie de Tetris, un émetteur Morse, un thérémine et un accordeur.'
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
];

# Musique et sons

Jouer une mélodie, envoyer un message en Morse, faire de la musique sans toucher la carte ou reconnaître une note. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/musique) et [en Arduino](/docs/software/arduino/projets/musique).
