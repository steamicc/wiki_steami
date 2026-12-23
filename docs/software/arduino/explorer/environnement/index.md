---
title: Température, humidité, pression
sidebar_position: 6
description: "Mesurer la température, l'humidité et la pression de l'air."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore lhumidité -->

export const cartes = [
{
titre: "Mesurer la température, l'humidité et la pression",
texte: "Les trois mesures et l'altitude, dans le même programme.",
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/arduino/explorer/environnement/mesurer',
ancres: ['mesurer-la-température-lhumidité-et-la-pression'],
},
{
titre: 'Le point de rosée',
texte: 'La température à laquelle la buée apparaît.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/arduino/explorer/environnement/point-de-rosee',
ancres: ['le-point-de-rosée'],
},
{
titre: "Suivre le temps qu'il fait (V1c)",
texte: 'Les mesures du BME280 et la tendance de la pression, dans le moniteur série.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/arduino/explorer/environnement/meteo-bme280',
},
{
titre: "Suivre le temps qu'il fait (V1a, V1b)",
texte: 'La température et la pression du WSEN-PADS, enregistrées toutes les 5 secondes.',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/environnement/meteo-wsen-pads',
},
{
titre: "Un journal d'humidité et de température",
texte: 'Une mesure toutes les 5 secondes dans un fichier du disque USB (V1a, V1b).',
image: '/img/diagrams/daplink-usb.svg',
alt: "Schéma de l'interface USB de la carte et de son disque",
lien: '/docs/software/arduino/explorer/environnement/journal',
},
{
titre: "Une alarme d'humidité",
texte: "Le buzzer bipe quand l'humidité dépasse 70 % (V1a, V1b).",
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/arduino/explorer/environnement/alarme',
},
{
titre: 'Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS',
texte: 'Tout ce que le composant sait faire, sans passer par la classe.',
image: '/img/software/micropython/jumelles/ecran-humidite-v1c.webp',
alt: "L'écran rond affiche l'humidité au-dessus d'une barre",
lien: '/docs/software/arduino/explorer/environnement/pilote',
ancres: ['avec-les-drivers-wsen-pads-wsen-hids-et-bme280'],
},
];

# Température, humidité, pression

La carte mesure la température, l'humidité et la pression de l'air. Le BME280 fait les trois mesures sur une V1c ; sur une V1a ou une V1b, le WSEN-HIDS donne la température et l'humidité, et le WSEN-PADS la pression. Les classes `SteamiTemperature`, `SteamiHumidity` et `SteamiPressure` choisissent le bon composant.

Les croquis viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi et republié sous licence GPL-3.0, sauf quelques exemples de la bibliothèque STeaMi, signalés sur leur page. Au-dessus de chaque croquis, le bouton **Essayer sur la carte** envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Une station climat](/docs/software/arduino/projets/instruments/station-env), [Une station météo](/docs/software/arduino/projets/instruments/weather-station).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/environnement) et [en blocs](/docs/software/blocs/explorer/environnement).
