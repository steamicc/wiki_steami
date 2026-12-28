---
title: Instruments de mesure
sidebar_position: 2
description: 'Onze instruments de mesure en blocs pour la carte STeaMi : podomètre, station météo, niveau à bulle, détecteur de métaux, sonomètre et d’autres.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore activites projets -->

export const cartes = [
{
titre: "Un podomètre",
texte: "Compter ses pas avec l'accéléromètre.",
image: '/img/software/blocs/projets/podometre.webp',
alt: "Écran rond de la carte : 3 pas et le début d'un arc",
lien: '/docs/software/blocs/projets/instruments/podometre',
},
{
titre: 'Sonomètre',
texte: 'Le niveau sonore sur une jauge verte, jaune ou rouge.',
image: '/img/software/micropython/activites/sound-meter-v1c.webp',
alt: 'Sonomètre : jauge verte du niveau sonore',
lien: '/docs/software/blocs/projets/instruments/sound-meter',
},
{
titre: 'Compter les étages',
texte: "La pression de l'air baisse quand on monte.",
image: '/img/software/blocs/ecrans/etages.webp',
alt: 'Écran rond de la carte : Étage 12, puis 35.3 m et A : départ ici',
lien: '/docs/software/blocs/projets/instruments/etages',
},
{
titre: 'Un thermomètre mini-maxi',
texte: 'Garder la température la plus basse et la plus haute.',
image: '/img/software/blocs/ecrans/mini-maxi.webp',
alt: 'Écran rond de la carte : Mini-maxi, 22 C au centre et 15 / 28 en bas',
lien: '/docs/software/blocs/projets/instruments/thermometre-mini-maxi',
},
{
titre: 'Mesurer une vitesse sans contact',
texte: 'Deux distances et une durée donnent une vitesse.',
image: '/img/software/blocs/ecrans/vitesse.webp',
alt: 'Écran rond de la carte : Vitesse, 0.08 m/s',
lien: '/docs/software/blocs/projets/instruments/vitesse',
},
{
titre: 'Une station météo',
texte: 'Quatre pages : température, humidité, pression et boussole.',
image: '/img/software/blocs/ecrans/meteo.webp',
alt: 'Écran rond de la carte : la courbe de la pression entre 950 et 1050 hPa',
lien: '/docs/software/blocs/projets/instruments/weather-station',
},
{
titre: 'Un niveau à bulle',
texte: "Une bulle qui suit l'inclinaison de la carte.",
image: '/img/software/blocs/ecrans/niveau.webp',
alt: 'Écran rond de la carte : un carré au centre et une bulle blanche en dessous',
lien: '/docs/software/blocs/projets/instruments/spirit-level',
},
{
titre: 'Un détecteur de métaux',
texte: 'Le métal change le champ magnétique mesuré par la carte.',
image: '/img/software/blocs/ecrans/metaux.webp',
alt: 'Écran rond de la carte : une jauge au tiers et 20.2 uT au centre',
lien: '/docs/software/blocs/projets/instruments/metal-detector',
},
{
titre: 'Un radar de recul',
texte: 'Des bips de plus en plus rapprochés.',
image: '/img/software/micropython/projets/radar-screen.webp',
alt: "L'écran rond d'une jauge de distance",
lien: '/docs/software/blocs/projets/instruments/parking-sensor',
},
{
titre: 'Quel matériau arrête le mieux le bruit ?',
texte: 'Comparer des isolants avec le microphone.',
image: '/img/software/blocs/ecrans/isolant.webp',
alt: 'Écran rond de la carte : Réf. 80 dB, trois barres vertes de hauteurs différentes et No 3 : -22 dB',
lien: '/docs/software/blocs/projets/instruments/isolant-phonique',
},
{
titre: 'Une station climat',
texte: 'Température, humidité et pression, avec un verdict de confort.',
image: '/img/software/blocs/ecrans/climat.webp',
alt: "Écran rond de la carte : CLIMAT, 22 C au centre d'une jauge verte, 50 % 1013 hPa et IDEAL",
lien: '/docs/software/blocs/projets/instruments/station-env',
},
];

# Instruments de mesure

La carte devient un instrument de mesure, avec son affichage sur l'écran rond. Le programme envoyé reste sur la carte et repart à chaque démarrage, sur batterie aussi (voir [Téléverser avec Vittascience](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser) ou [Télécharger avec MakeCode](/docs/software/blocs/outils/makecode/telecharger)).

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/projets/instruments) et [en Arduino](/docs/software/arduino/projets/instruments).
