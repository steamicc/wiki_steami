---
title: Mouvement
sidebar_position: 4
description: Lire l'accélération, la vitesse de rotation, l'orientation et la chute de la carte STeaMi avec les blocs.
sidebar_label: Mouvement et boussole
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore laccélération -->

export const cartes = [
{
titre: 'Accélération et vitesse de rotation',
texte: "L'accélération sur l'écran, avec l'orientation de la carte.",
image: '/img/software/blocs/mouvement-acceleration-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : Accélération en titre, -0.99 g au centre, SCREEN_UP en bas",
lien: '/docs/software/blocs/explorer/mouvement/acceleration',
ancres: ['lire-laccélération-et-la-vitesse-de-rotation'],
},
{
titre: 'Orientation et chute',
texte: 'Savoir comment la carte est posée, détecter une chute libre.',
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/blocs/explorer/mouvement/orientation',
ancres: ['orientation-et-chute'],
},
];

# Mouvement : accéléromètre et gyroscope

Le capteur ISM330DL réunit un accéléromètre et un gyroscope : il mesure les mouvements de la carte et sa position par rapport à la pesanteur. La direction du nord, elle, se lit avec la [Boussole](/docs/software/blocs/explorer/mouvement/boussole).

| Bloc (Capteurs › STeaMi)                                        | Ce qu'il donne                                                                                                         |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **[ISM330DL] accélération …**, choix **accélération X, Y ou Z** | l'accélération sur un axe, en g (1 g : la pesanteur)                                                                   |
| **[ISM330DL] accélération …**, choix **gyroscope X, Y ou Z**    | la vitesse de rotation autour d'un axe, en °/s                                                                         |
| **[…] valeurs des 3 axes**                                      | la liste des trois axes de l'accéléromètre, du gyroscope ou du magnétomètre                                            |
| **[…] force totale**                                            | la norme de l'accélération, en g, ou du champ magnétique, en µT                                                        |
| **[ISM330DL] orientation de la carte**                          | un texte : `SCREEN_UP` (à plat, écran vers le haut), `SCREEN_DOWN`, `TOP_EDGE_DOWN` (dressée sur un bord)… ou `MOVING` |
| **[ISM330DL] la carte est …**                                   | vrai quand la carte a l'orientation choisie, par exemple **écran vers le haut**                                        |
| **[ISM330DL] carte secouée (seuil … g)**                        | vrai quand l'accélération dépasse le seuil, 2 g par défaut                                                             |
| **[ISM330DL] carte en chute libre (seuil … g)**                 | vrai pendant une chute, quand l'accélération passe sous le seuil, 0,3 g par défaut                                     |

<AccueilCartes cartes={cartes} />

## Avec le pilote ISM330DL

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote ISM330DL donne accès à ce qu'elle ne propose pas, comme les plages de mesure. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote ISM330DL](/docs/software/micropython/explorer/mouvement/pilote).

**En faire un projet** : [Une alarme de mouvement](/docs/software/blocs/projets/objets/alarme-mouvement).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/mouvement) et [en Arduino](/docs/software/arduino/explorer/mouvement).
- Le schéma des [axes de la carte](/docs/software/micropython/explorer/mouvement#les-axes-de-la-carte), sur la page MicroPython.
