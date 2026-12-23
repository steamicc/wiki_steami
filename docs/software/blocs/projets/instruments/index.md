---
title: Instruments de mesure
sidebar_position: 2
description: 'Un podomètre et un sonomètre en blocs pour la carte STeaMi.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: "Un podomètre",
texte: "Compter ses pas avec l'accéléromètre.",
image: '/img/software/blocs/projets/podometre.webp',
alt: "Écran rond de la carte : 3 pas et le début d'un arc",
lien: '/docs/software/blocs/projets/instruments/podometre',
},
{
titre: 'Sonomètre',
texte: 'Le niveau sonore sur une jauge verte, jaune ou rouge.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre : jauge verte du niveau sonore',
lien: '/docs/software/blocs/projets/instruments/sound-meter',
},
];

# Instruments de mesure

La carte devient un instrument de mesure, avec son affichage sur l'écran rond. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)). Le podomètre a été essayé dans les simulateurs de Vittascience et de STeaMi Python, pas encore sur une carte.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/instruments) et [en Arduino](/docs/software/arduino/projets/instruments).
