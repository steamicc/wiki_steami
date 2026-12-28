---
title: À plusieurs cartes
sidebar_position: 6
description: 'Cinq projets en blocs où plusieurs cartes STeaMi se parlent par Bluetooth : patate chaude, lucioles, alarme de porte, épidémie et partage de distances.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'La patate chaude',
texte: 'La passer avant la fin du temps, par radio.',
image: '/img/software/blocs/ecrans/patate.webp',
alt: 'Écran rond de la carte : BC46, un grand disque jaune, la patate, et A : passer !',
lien: '/docs/software/blocs/projets/plusieurs/patate-chaude',
},
{
titre: "Des lucioles qui s'accordent",
texte: 'Chaque carte se règle sur ses voisines, sans chef.',
image: '/img/software/blocs/ecrans/luciole.webp',
alt: 'Écran rond de la carte : une luciole au ventre jaune allumé et Voisines : 1',
lien: '/docs/software/blocs/projets/plusieurs/lucioles',
},
{
titre: 'Une alarme de porte',
texte: 'Une carte sur la porte, une autre qui prévient.',
image: '/img/software/blocs/ecrans/alarme.webp',
alt: 'Écran rond de la carte : Alarme et Ouverte en rouge',
lien: '/docs/software/blocs/projets/plusieurs/alarme-porte',
},
{
titre: 'Simuler une épidémie par radio',
texte: 'La classe entière devient un modèle de contagion.',
image: '/img/software/blocs/ecrans/epidemie.webp',
alt: 'Écran rond de la carte : un grand disque rouge, Malade, et Malades : 1 sur 1',
lien: '/docs/software/blocs/projets/plusieurs/epidemie',
},
{
titre: 'Réseau de cartes qui partagent leur distance',
texte: 'Chaque carte annonce sa mesure et affiche celles des autres.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Écran rond d'une carte qui annonce son nom et sa distance",
lien: '/docs/software/blocs/projets/plusieurs/ble-steami-adv',
},
];

# À plusieurs cartes

Des cartes qui jouent, s'accordent, préviennent ou se contaminent, par Bluetooth. Chaque projet se fait à partir de deux cartes, avec le même programme sur chacune. Les annonces ont le même format dans les trois langages : une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino. Chaque carte a besoin de sa pile radio (voir [La pile radio](/docs/software/blocs/explorer/radio#la-pile-radio)). Le programme envoyé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Téléverser avec Vittascience](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser) ou [Télécharger avec MakeCode](/docs/software/blocs/outils/makecode/telecharger)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/plusieurs) et [en Arduino](/docs/software/arduino/projets/plusieurs).
