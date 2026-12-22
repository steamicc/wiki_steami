---
title: Objets et animations
sidebar_position: 4
description: "Une lampe qui s'allume en tapant dans les mains, en blocs, pour la carte STeaMi."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Interrupteur à claquement',
texte: "Taper dans les mains allume la LED, recommencer l'éteint.",
image: '/img/software/micropython/activites/clap-led-v1c.webp',
alt: "L'écran rond : l'état de la lampe et le nombre de claquements",
lien: '/docs/software/blocs/projets/objets/clap-led',
},
];

# Objets et animations

La carte devient un objet qui réagit à ce qui l'entoure. Le programme téléversé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Ce que fait Téléverser](/docs/software/blocs/outils/fonctionnement#ce-que-fait-téléverser)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/objets) et [en Arduino](/docs/software/arduino/projets/objets).
