---
title: Mesurer la consommation
sidebar_position: 5
description: "Des activités en Arduino qui mesurent le courant que la carte STeaMi tire de sa batterie pendant que les LED, le buzzer, l'écran, un capteur ou la radio travaillent."
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'La consommation des LED',
texte: 'Le courant de chaque couleur.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/leds',
ancres: ['battery-led'],
},
{
titre: 'La consommation du buzzer',
texte: 'Un son coûte-t-il cher ? Cinq fréquences et trois durées.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/buzzer',
ancres: ['battery-buzzer'],
},
{
titre: 'La consommation du capteur de distance',
texte: 'Le capteur arrêté, puis en mesure.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/distance',
ancres: ['battery-distance'],
},
{
titre: "La consommation de l'écran",
texte: 'Un écran noir, un texte, puis un écran blanc.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/ecran',
ancres: ['battery-screen'],
},
{
titre: "La consommation du capteur de température et d'humidité",
texte: 'Le capteur au repos, puis lu sans pause.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/environnement',
ancres: ['battery-temp-humidity'],
},
{
titre: 'La consommation des annonces Bluetooth',
texte: 'Une annonce toutes les 100 ms, puis toutes les secondes.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/annonces',
ancres: ['battery-ble-mode'],
},
{
titre: "La consommation de l'écoute et des annonces",
texte: "Le courant pendant l'écoute, puis pendant une annonce.",
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/ecoute',
ancres: ['battery-ble-scan-adv'],
},
{
titre: "La consommation d'une connexion Bluetooth",
texte: 'Deux cartes connectées, chacune mesure.',
image: '/img/software/blocs/batterie-charge-v1c.webp',
alt: 'Jauge de batterie sur l’écran rond',
lien: '/docs/software/arduino/parcours/consommation/connexion',
ancres: ['battery-ble-talk-peripheral', 'battery-ble-talk-central'],
},
];

<!-- cspell:ignore activites -->

# Mesurer la consommation

![Une batterie géante remplie de liquide vert se vide par un robinet dans un verre mesureur ; un autre personnage surveille le niveau à la loupe](/img/software/parcours/parcours-consommation-banniere.webp)

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (classe `SteamiBattery`, voir [Batterie](/docs/software/arduino/explorer/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité, sauf celle de la connexion Bluetooth, compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, la jauge donne un courant négatif ; le croquis change son signe et affiche une consommation positive. Téléverser le croquis, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Le moniteur série donne aussi les résultats, quand le câble USB est branché. Les textes sont en français, comme dans les programmes MicroPython.

Les deux activités sur les annonces Bluetooth existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. Les mesures et les annonces sont les mêmes, aux petits écarts près indiqués sous chaque version : les deux versions se comprennent entre elles, et avec les programmes MicroPython et en blocs.

<AccueilCartes cartes={cartes} />
