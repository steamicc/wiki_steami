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
lien: '/docs/software/arduino/explorer/mouvement/boussole/a-plat',
ancres: ['carte-tenue-à-plat'],
},
{
titre: 'Le cap, carte inclinée',
texte: "Corriger l'inclinaison avec l'accéléromètre.",
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/arduino/explorer/mouvement/boussole/inclinee',
ancres: ['carte-tenue-inclinée'],
},
{
titre: "Une boussole à l'écran avec le pilote",
texte: 'Une calibration à plat, puis le cap en texte (écran des V1a et V1b).',
image: '/img/accueil/carte-v1c.svg',
alt: 'Dessin de la carte STeaMi vue de dessus',
lien: '/docs/software/arduino/explorer/mouvement/boussole/ecran',
},
{
titre: 'Enregistrer le champ magnétique',
texte: 'Une mesure par seconde, pendant une minute, dans le fichier du disque USB.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/mouvement/boussole/journal',
},
{
titre: 'Avec le pilote LIS2MDL',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond",
lien: '/docs/software/arduino/explorer/mouvement/boussole/pilote',
ancres: ['avec-le-driver-lis2mdl'],
},
];

<!-- cspell:ignore Minmax -->

# Boussole : magnétomètre

Le magnétomètre LIS2MDL mesure le champ magnétique autour de la carte : `SteamiCompass` en déduit la direction du nord. Pour un cap juste, il faut d'abord calibrer la boussole, comme l'explique [Le cap, carte à plat](/docs/software/arduino/explorer/mouvement/boussole/a-plat#calibration).

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0, sauf quelques exemples de la bibliothèque STeaMi, signalés sur leur page. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

## Mesurer le champ magnétique

`SteamiMagnetometer` donne le champ magnétique sur les trois axes, en µT, et `strength()` son intensité. Avant toute calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre. Après une calibration (`cm` dans la zone de configuration, ou `calibrate()` comme pour la boussole), ce décalage est retiré : loin des aimants et du métal, `strength()` vaut alors environ 25 à 65 µT. `SteamiMagnetometer` et `SteamiCompass` partagent le même LIS2MDL : une calibration faite par l'une sert à l'autre. L'exemple [**STeaMi → STEAMI_BOARD → Magnetometer**](/docs/software/arduino/reference/exemples/steami-board/mouvement/magnetometre) affiche le champ et se calibre, lui aussi, par un appui sur MENU. Si le capteur ne répond pas, `read()`, `x()`, `y()`, `z()` et `strength()` renvoient `NAN` (affiché `nan`), et `calibrate()` ne fait rien et renvoie `false`.

**En faire un projet** : [Le détecteur de métaux](/docs/software/arduino/projets/instruments/metal-detector).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/mouvement/boussole) et [en blocs](/docs/software/blocs/explorer/mouvement/boussole).
