---
title: Mouvement
sidebar_position: 4
sidebar_label: Mouvement et boussole
description: 'Savoir si la carte bouge, tourne, penche ou tombe.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore laccélération -->

export const cartes = [
{
titre: 'Accélération et vitesse de rotation',
texte: "Les trois axes de l'accéléromètre et du gyroscope.",
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/micropython/explorer/mouvement/acceleration',
ancres: ['lire-laccélération-et-la-vitesse-de-rotation'],
},
{
titre: 'Orientation et chute',
texte: 'Savoir comment la carte est posée, détecter une chute libre.',
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/micropython/explorer/mouvement/orientation',
ancres: ['orientation-et-chute'],
},
{
titre: 'Avec le pilote ISM330DL',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/micropython/explorer/mouvement/pilote',
ancres: ['avec-le-pilote-ism330dl'],
},
];

# Mouvement : accéléromètre et gyroscope

Le capteur ISM330DL réunit un accéléromètre et un gyroscope : il mesure les mouvements de la carte et sa position par rapport à la pesanteur. Le même programme marche sur les trois releases. La direction du nord, elle, se lit avec la [Boussole](/docs/software/micropython/explorer/mouvement/boussole).

<AccueilCartes cartes={cartes} />

## Les axes de la carte

Au repos, l'accéléromètre ne mesure que la pesanteur, 1 g. L'axe qui la lit dépend de la position de la carte. Sous chaque valeur, le schéma donne le texte que renvoie `orientation()` :

![Six positions de la carte et ce que lit l'accéléromètre : debout, connecteur en bas, x vaut -1 g ; tête en bas, x vaut +1 g ; sur le bord droit, y vaut +1 g ; sur le bord gauche, y vaut -1 g ; à plat, écran vers le haut, z vaut -1 g ; écran vers le bas, z vaut +1 g](/img/diagrams/axes-carte.svg)

Entre deux positions, la pesanteur se partage entre les axes. Carte à plat, écran vers le haut, la pencher **vers la droite** fait monter `y`, et la pencher **vers le haut de l'écran** fait monter `x`. C'est ce qu'utilise [La course à l'œuf](/docs/software/micropython/projets/jeux/oeuf-cuillere) pour faire rouler son œuf.

**En faire un projet** : [Un podomètre](/docs/software/micropython/projets/instruments/podometre), [Le niveau à bulle](/docs/software/micropython/projets/instruments/spirit-level), [Le labyrinthe à incliner](/docs/software/micropython/projets/jeux/maze-game).

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/mouvement) et [en blocs](/docs/software/blocs/explorer/mouvement).
