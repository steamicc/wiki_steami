---
title: Température, humidité, pression
sidebar_position: 6
description: "Mesurer la température, l'humidité et la pression de l'air."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: "Mesurer la température, l'humidité et la pression",
texte: "Les trois mesures et l'altitude, dans le même programme.",
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/micropython/explorer/environnement/mesurer',
ancres: ['mesurer-la-température-lhumidité-et-la-pression'],
},
{
titre: 'Le point de rosée',
texte: 'La température à laquelle la buée apparaît.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/micropython/explorer/environnement/point-de-rosee',
ancres: ['le-point-de-rosée'],
},
{
titre: "Suivre le temps qu'il fait (V1c)",
texte: "Les mesures du BME280 et l'altitude, enregistrées toutes les 5 secondes.",
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/environnement/meteo-bme280',
},
{
titre: "Suivre le temps qu'il fait (V1a, V1b)",
texte: 'La température et la pression du WSEN-PADS, enregistrées toutes les 5 secondes.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/environnement/meteo-wsen-pads',
},
{
titre: "Un journal d'humidité et de température",
texte: 'Une mesure toutes les 5 secondes dans un fichier du disque USB (V1a, V1b).',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/micropython/explorer/environnement/journal',
},
{
titre: "Une alarme d'humidité",
texte: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b).",
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/micropython/explorer/environnement/alarme',
},
{
titre: 'Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/micropython/explorer/environnement/pilote',
ancres: ['avec-les-pilotes-bme280-wsen-hids-et-wsen-pads'],
},
];

<!-- cspell:ignore Würth humidite lhumidité -->

# Température, humidité, pression

La carte mesure la température, l'humidité et la pression de l'air. Le BME280 fait les trois mesures sur une V1c ; sur une V1a ou une V1b, le WSEN-HIDS donne la température et l'humidité, et le WSEN-PADS la pression. Les classes `Temperature`, `Humidity` et `Pressure` choisissent le bon composant.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Un thermomètre mini-maxi](/docs/software/micropython/projets/instruments/thermometre-mini-maxi), [Une station climat](/docs/software/micropython/projets/instruments/station-env), [Une station météo](/docs/software/micropython/projets/instruments/weather-station).

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/environnement) et [en blocs](/docs/software/blocs/explorer/environnement).
