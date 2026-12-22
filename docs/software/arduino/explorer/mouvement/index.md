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
lien: '/docs/software/arduino/explorer/mouvement/acceleration',
ancres: ['lire-laccélération-et-la-vitesse-de-rotation'],
},
{
titre: 'Orientation et chute',
texte: 'Savoir comment la carte est posée, détecter une chute libre.',
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/arduino/explorer/mouvement/orientation',
ancres: ['orientation-et-chute'],
},
{
titre: 'Avec le pilote ISM330DL',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/diagrams/axes-carte.svg',
alt: 'Les trois axes de la carte',
lien: '/docs/software/arduino/explorer/mouvement/pilote',
ancres: ['avec-le-driver-ism330dl'],
},
];

# Mouvement : accéléromètre et gyroscope

Le capteur ISM330DL réunit un accéléromètre et un gyroscope : il mesure les mouvements de la carte et sa position par rapport à la pesanteur. Le même croquis marche sur les trois releases. La direction du nord, elle, se lit avec la [Boussole](/docs/software/arduino/explorer/mouvement/boussole).

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0, sauf quelques exemples de la bibliothèque STeaMi, signalés sur leur page. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

## Les axes de la carte

Au repos, l'accéléromètre ne mesure que la pesanteur, 1 g. L'axe qui la lit dépend de la position de la carte. Sous chaque valeur, le schéma donne le texte que renvoie `orientation()` :

![Six positions de la carte et ce que lit l'accéléromètre : debout, connecteur en bas, x vaut -1 g ; tête en bas, x vaut +1 g ; sur le bord droit, y vaut +1 g ; sur le bord gauche, y vaut -1 g ; à plat, écran vers le haut, z vaut -1 g ; écran vers le bas, z vaut +1 g](/img/diagrams/axes-carte.svg)

Entre deux positions, la pesanteur se partage entre les axes. Carte à plat, écran vers le haut, la pencher **vers la droite** fait monter `y`, et la pencher **vers le haut de l'écran** fait monter `x`. Un jeu qui se pilote en penchant la carte lit ces deux axes.

**En faire un projet** : [Le niveau à bulle](/docs/software/arduino/projets/instruments/spirit-level), [Le labyrinthe à incliner](/docs/software/arduino/projets/jeux/maze-game), [Une alarme de mouvement](/docs/software/arduino/projets/objets/alarme-mouvement).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/mouvement) et [en blocs](/docs/software/blocs/explorer/mouvement).
