---
title: Boussole
sidebar_position: 1
description: 'Mesurer le champ magnétique et trouver le nord.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Le cap, carte à plat',
texte: "La direction du nord, la carte posée ou tenue à l'horizontale.",
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/explorer/mouvement/boussole/a-plat',
ancres: ['carte-tenue-à-plat'],
},
{
titre: 'Le cap, carte inclinée',
texte: "Corriger l'inclinaison avec l'accéléromètre.",
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/explorer/mouvement/boussole/inclinee',
ancres: ['carte-tenue-inclinée'],
},
{
titre: 'Le champ magnétique',
texte: 'Les trois composantes du champ, en microteslas.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/explorer/mouvement/boussole/champ-magnetique',
ancres: ['le-champ-magnétique'],
},
{
titre: "Une boussole à l'écran avec le pilote",
texte: 'Une calibration à plat, puis une rose des vents qui suit le nord.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/explorer/mouvement/boussole/ecran',
},
{
titre: 'Enregistrer le champ magnétique',
texte: 'Une mesure par seconde, pendant une minute, dans le fichier du disque USB.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/mouvement/boussole/journal',
},
{
titre: 'Avec le pilote LIS2MDL',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/micropython/explorer/mouvement/boussole/pilote',
ancres: ['avec-le-pilote-lis2mdl'],
},
];

<!-- cspell:ignore minmax -->

# Boussole : magnétomètre

Le magnétomètre LIS2MDL mesure le champ magnétique autour de la carte : `Compass` en déduit la direction du nord. Pour un cap juste, il faut d'abord calibrer la boussole, comme l'explique [Le cap, carte à plat](/docs/software/micropython/explorer/mouvement/boussole/a-plat#calibration). Le même programme marche sur les trois releases.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Le détecteur de métaux](/docs/software/micropython/projets/instruments/metal-detector), [Un tour de magie](/docs/software/micropython/projets/objets/tour-de-magie), [Une alarme de porte](/docs/software/micropython/projets/plusieurs/alarme-porte).

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/mouvement/boussole) et [en blocs](/docs/software/blocs/explorer/mouvement/boussole).
