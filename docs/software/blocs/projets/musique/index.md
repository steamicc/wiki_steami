---
title: Musique et sons
sidebar_position: 3
description: 'Un accordeur en blocs pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Accordeur',
texte: 'Trouver la note jouée et de combien elle est fausse.',
image: '/img/software/micropython/activites/tuner-v1c.webp',
alt: "L'accordeur sur l'écran rond : la note entendue et son écart en cents",
lien: '/docs/software/blocs/projets/musique/tuner',
},
];

# Musique et sons

Un accordeur qui écoute une note et montre de combien elle est fausse. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/musique) et [en Arduino](/docs/software/arduino/projets/musique).
