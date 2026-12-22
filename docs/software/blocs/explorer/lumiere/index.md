---
title: Lumière, couleur et gestes
sidebar_position: 7
description: Mesurer la lumière et la couleur, et détecter les gestes, avec les blocs de la carte STeaMi V1a et V1b.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Mesurer la lumière et la couleur',
texte: 'La lumière ambiante et sa part de rouge, dans la console.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/blocs/explorer/lumiere/mesurer',
ancres: ['mesurer-la-lumière-et-la-couleur'],
},
{
titre: 'Détecter les gestes',
texte: 'Une main qui passe à gauche, à droite, en haut ou en bas.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/blocs/explorer/lumiere/gestes',
ancres: ['détecter-les-gestes'],
},
];

# Lumière, couleur et gestes (V1a et V1b)

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b. Ses blocs n'apparaissent que dans l'éditeur ouvert pour ces révisions : [éditeur pour une V1a](https://vittascience.steami.cc/steami/?board=v1a), [éditeur pour une V1b](https://vittascience.steami.cc/steami/?board=v1b). Lancés sur une V1c, ils ne mesurent rien : la lumière et la couleur valent 0, et la console l'explique une fois. Voir [Reconnaître la carte](/docs/software/blocs/explorer/avance/carte).

| Bloc (Capteurs › STeaMi)                                    | Ce qu'il donne                                              |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| **[APDS9960] lumière ambiante**, choix **lumière ambiante** | une valeur qui grandit avec la lumière                      |
| **[APDS9960] lumière ambiante**, choix **distance**         | la proximité d'un objet, de 0 (loin) à 255 (au contact)     |
| **[APDS9960] lumière ambiante**, choix **geste**            | le dernier geste de la main au-dessus du capteur, ou `none` |
| **[APDS9960] quantité de …**                                | la part de rouge, de vert ou de bleu dans la lumière reçue  |
| **[APDS9960] couleur détectée**                             | la couleur reçue, sous la forme (rouge, vert, bleu)         |
| **[APDS9960] attendre un geste pendant … ms**               | attend un geste et le renvoie, ou `none` à la fin du délai  |

<AccueilCartes cartes={cartes} />

## Avec le pilote APDS-9960

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote APDS-9960 donne accès à ce qu'elle ne propose pas, comme les réglages du capteur. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote APDS-9960](/docs/software/micropython/explorer/lumiere/pilote).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/lumiere) et [en Arduino](/docs/software/arduino/explorer/lumiere).
