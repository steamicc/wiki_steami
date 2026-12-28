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

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b. Sur une V1c, ses blocs ne mesurent rien : la lumière et la couleur valent 0, et la console l'explique une fois. Voir [Reconnaître la carte](/docs/software/blocs/explorer/avance/carte).

<ChoixEditeur />

<Vittascience>

Les blocs n'apparaissent que dans l'éditeur ouvert pour ces révisions : [éditeur pour une V1a](https://vittascience.steami.cc/steami/?board=v1a), [éditeur pour une V1b](https://vittascience.steami.cc/steami/?board=v1b).

| Bloc (Capteurs › STeaMi)                                    | Ce qu'il donne                                              |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| **[APDS9960] lumière ambiante**, choix **lumière ambiante** | une valeur qui grandit avec la lumière                      |
| **[APDS9960] lumière ambiante**, choix **distance**         | la proximité d'un objet, de 0 (loin) à 255 (au contact)     |
| **[APDS9960] lumière ambiante**, choix **geste**            | le dernier geste de la main au-dessus du capteur, ou `none` |
| **[APDS9960] quantité de …**                                | la part de rouge, de vert ou de bleu dans la lumière reçue  |
| **[APDS9960] couleur détectée**                             | la couleur reçue, sous la forme (rouge, vert, bleu)         |
| **[APDS9960] attendre un geste pendant … ms**               | attend un geste et le renvoie, ou `none` à la fin du délai  |

</Vittascience>

<MakeCode>

Les blocs sont dans **Capteurs**, sous **plus**, quelle que soit la révision de la carte. La carte simulée est une V1c : pour ces blocs, il faut une vraie carte.

| Bloc (Capteurs › plus)        | Ce qu'il donne                                                      |
| ----------------------------- | ------------------------------------------------------------------- |
| **lumière ambiante**          | une valeur qui grandit avec la lumière                              |
| **quantité de lumière …**     | la part de rouge, de vert ou de bleu dans la lumière reçue          |
| **couleur vue**               | la couleur reçue, à brancher dans un bloc de l'écran                |
| **geste vu en moins de … ms** | attend un geste de la main ; vaut **geste aucun** à la fin du délai |
| **geste …**                   | un geste, à comparer avec le geste vu                               |
| **nom de …**                  | le nom d'un geste, pour l'afficher : `LEFT`, par exemple, ou `NONE` |

Aucun bloc ne donne la proximité mesurée par ce capteur : utiliser le [capteur de distance](/docs/software/blocs/explorer/distance).

</MakeCode>

<AccueilCartes cartes={cartes} />

## Avec le pilote APDS-9960

Le pilote APDS-9960 donne accès à ce que les blocs ne proposent pas, comme les réglages du capteur. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote APDS-9960](/docs/software/micropython/explorer/lumiere/pilote).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/lumiere) et [en Arduino](/docs/software/arduino/explorer/lumiere).
