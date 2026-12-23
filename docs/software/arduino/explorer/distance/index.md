---
title: Distance
sidebar_position: 5
description: "Mesurer la distance d'un objet devant la carte, sans le toucher."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Mesurer la distance',
texte: "La distance de l'objet le plus proche, en millimètres ou en centimètres.",
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/arduino/explorer/distance/mesurer',
ancres: ['mesurer-la-distance'],
},
{
titre: 'Détecter un objet proche',
texte: "Savoir si un objet est là, sans s'occuper de la distance.",
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/arduino/explorer/distance/proximite',
ancres: ['mesurer-la-proximité'],
},
{
titre: 'Une alarme de proximité',
texte: 'Le buzzer sonne à moins de 20 cm, de plus en plus aigu quand l’objet s’approche.',
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/arduino/explorer/distance/alarme',
},
{
titre: "Une jauge de distance à l'écran",
texte: "Un anneau qui se remplit quand un objet s'approche, et la distance au centre.",
image: '/img/software/micropython/projets/radar-screen.webp',
alt: "L'écran rond affiche RADAR, 500 mm au centre et un anneau à moitié rempli",
lien: '/docs/software/arduino/explorer/distance/jauge',
},
{
titre: 'Avec le pilote VL53L1X',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/blocs/distance-mesure-v1c.webp',
alt: "L'écran rond affiche une distance en millimètres",
lien: '/docs/software/arduino/explorer/distance/pilote',
ancres: ['avec-le-driver-vl53l1x'],
},
];

# Distance : capteur de temps de vol

Le capteur VL53L1X envoie une lumière infrarouge invisible et mesure le temps qu'elle met à revenir : il donne la distance de l'objet qui lui fait face. Il est présent sur les trois releases, et le même croquis marche sur chacune.

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0, sauf quelques exemples de la bibliothèque STeaMi, signalés sur leur page. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor), [Un thérémine](/docs/software/arduino/projets/musique/theremine).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/distance) et [en blocs](/docs/software/blocs/explorer/distance).
