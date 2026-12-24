---
title: Instruments de mesure
sidebar_position: 2
description: 'Onze instruments de mesure en Arduino pour la carte STeaMi : podomètre, étages, vitesse, isolants phoniques, thermomètre, stations météo et climat, sonomètre, niveau à bulle, détecteur de métaux et radar de recul.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: 'Un podomètre',
texte: "Compter ses pas avec l'accéléromètre.",
image: '/img/software/micropython/projets/podometre.webp',
alt: 'Écran rond : le nombre de pas',
lien: '/docs/software/arduino/projets/instruments/podometre',
},
{
titre: 'Compter les étages montés',
texte: "La pression de l'air baisse quand on monte.",
image: '/img/software/micropython/projets/etages.webp',
alt: "Écran rond : le nombre d'étages",
lien: '/docs/software/arduino/projets/instruments/etages',
},
{
titre: 'Un thermomètre mini-maxi',
texte: 'La température, et ses extrêmes depuis le départ.',
image: '/img/software/micropython/projets/thermometre-mini-maxi.webp',
alt: 'Écran rond : un cadran gradué et trois aiguilles, bleue, blanche et rouge',
lien: '/docs/software/arduino/projets/instruments/thermometre-mini-maxi',
},
{
titre: 'Quel matériau arrête le mieux le bruit ?',
texte: 'Comparer des isolants avec le microphone.',
image: '/img/software/micropython/projets/isolant-phonique.webp',
alt: "Écran rond de la mesure d'isolation",
lien: '/docs/software/arduino/projets/instruments/isolant-phonique',
},
{
titre: 'Mesurer une vitesse sans contact',
texte: 'Deux distances et une durée donnent une vitesse.',
image: '/img/software/micropython/projets/vitesse.webp',
alt: 'Écran rond : la vitesse mesurée',
lien: '/docs/software/arduino/projets/instruments/vitesse',
},
{
titre: 'Une station météo',
texte: 'Température, humidité, pression et boussole sur quatre pages.',
image: '/img/software/micropython/projets/weather-station.webp',
alt: "Écran rond : l'humidité sur une jauge bleue",
lien: '/docs/software/arduino/projets/instruments/weather-station',
},
{
titre: 'Une station climat',
texte: 'Température, humidité et pression, avec un verdict de confort.',
image: '/img/software/micropython/projets/station-env.webp',
alt: 'Écran rond : la température sur une jauge verte et le mot IDEAL',
lien: '/docs/software/arduino/projets/instruments/station-env',
},
{
titre: 'Sonomètre',
texte: 'Le niveau sonore sur une jauge verte, jaune ou rouge.',
image: '/img/software/arduino/activites/sound-meter-v1c.webp',
alt: 'Sonomètre : jauge verte du niveau sonore',
lien: '/docs/software/arduino/projets/instruments/sound-meter',
},
{
titre: 'Le niveau à bulle',
texte: 'Une bulle qui se centre quand la carte est à plat.',
image: '/img/software/micropython/projets/spirit-level.webp',
alt: 'Écran rond : la bulle au centre du repère',
lien: '/docs/software/arduino/projets/instruments/spirit-level',
},
{
titre: 'Le détecteur de métaux',
texte: 'Le magnétomètre repère un aimant ou un objet en fer.',
image: '/img/software/micropython/jumelles/ecran-boussole-v1c.webp',
alt: "Une rose des vents sur l'écran rond, dessinée avec le même magnétomètre",
lien: '/docs/software/arduino/projets/instruments/metal-detector',
},
{
titre: 'Le radar de recul',
texte: "Des bips de plus en plus rapides à l'approche d'un obstacle.",
image: '/img/software/micropython/projets/radar-screen.webp',
alt: "Une distance sur l'écran rond, mesurée par le même capteur",
lien: '/docs/software/arduino/projets/instruments/parking-sensor',
},
];

# Instruments de mesure

Chaque projet transforme la lecture d'un capteur en une grandeur utile : le temps qu'il fait, un niveau sonore, une pente, une distance.

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/instruments) et [en blocs](/docs/software/blocs/projets/instruments).
