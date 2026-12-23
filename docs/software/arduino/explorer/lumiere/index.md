---
title: Lumière, couleur et gestes
sidebar_label: Lumière, couleur et gestes
sidebar_position: 7
description: 'Mesurer la lumière, reconnaître une couleur ou un geste, sur la V1a et la V1b.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Mesurer la lumière et la couleur',
texte: 'La lumière ambiante et ses parts de rouge, de vert et de bleu.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/lumiere/mesurer',
ancres: ['mesurer-la-lumière-et-la-couleur'],
},
{
titre: 'Détecter les gestes',
texte: 'Une main qui passe à gauche, à droite, en haut ou en bas.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/lumiere/gestes',
ancres: ['détecter-les-gestes'],
},
{
titre: 'Nommer la couleur dominante',
texte: "L'écran nomme la couleur dominante d'un objet tenu près du capteur.",
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/lumiere/lampe',
},
{
titre: 'Un thérémine de lumière',
texte: 'La lumière choisit la note : une main au-dessus du capteur la fait descendre.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/lumiere/theremine',
},
{
titre: 'Avec le pilote APDS-9960',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/lumiere/pilote',
ancres: ['avec-le-driver-apds-9960'],
},
];

<!-- cspell:ignore lumiere -->

# Lumière, couleur et gestes (V1a et V1b)

Le capteur APDS-9960 mesure la lumière ambiante et la couleur, et reconnaît les gestes de la main. Il est présent sur la V1a et la V1b seulement : la V1c n'a pas de capteur de lumière, de couleur ni de gestes. Les croquis s'y téléversent, mais ne mesurent rien.

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/lumiere) et [en blocs](/docs/software/blocs/explorer/lumiere).
