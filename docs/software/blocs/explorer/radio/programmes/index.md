---
title: Programmes Bluetooth
sidebar_position: 6
description: 'Des programmes en blocs qui utilisent le Bluetooth de la carte STeaMi : une balise et un détecteur de proximité.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Une balise',
texte: 'Annoncer sa température à tous les appareils voisins.',
image: '/img/software/micropython/activites/ble-beacon-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 21.2 en grands chiffres avec C en dessous, puis le nom STeaMi-37DE de la carte et Annonce en cours en gris",
lien: '/docs/software/blocs/explorer/radio/programmes/balise',
ancres: ['ble-beacon'],
},
{
titre: 'Détecteur de proximité',
texte: 'Une jauge monte quand une carte balise se rapproche.',
image: '/img/software/micropython/activites/ble-rssi-proximity-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 4s... en gris",
lien: '/docs/software/blocs/explorer/radio/programmes/proximite',
ancres: ['ble-rssi-proximity'],
},
];

<!-- cspell:ignore activites réannonce réannoncé rssi -->

# Programmes Bluetooth

Ces programmes utilisent le Bluetooth de la carte avec les [blocs de radio](/docs/software/blocs/explorer/radio/annonces-radio#bluetooth-entre-cartes) : une carte annonce un nom et une valeur, et les appareils voisins l'écoutent. Ils existent aussi [en MicroPython](/docs/software/micropython/explorer/radio/programmes), avec des programmes plus complets. Les annonces ont le même format dans les trois langages : avec un même programme, une carte programmée en blocs entend une carte programmée en MicroPython ou en Arduino.

<ChoixEditeur />

:::note Avant de commencer

- Chaque carte a besoin de sa pile radio : voir [La pile radio](/docs/software/blocs/explorer/radio#la-pile-radio).

<Vittascience>

- Les blocs Radio demandent le firmware MicroPython que l'éditeur installe au téléversement (voir [Installation](/docs/software/blocs/demarrer/installation)).
- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](/docs/software/blocs/outils/vittascience/fonctionnement#ce-que-fait-téléverser)). Pour un programme à deux cartes, téléverser chaque programme sur sa carte, puis débrancher les cartes.
- Sans deuxième carte, le simulateur suffit pour les échanges : voir [Essayer sans deuxième carte](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte). La force du signal y vaut toujours -60 dBm.

</Vittascience>

<MakeCode>

- Le programme envoyé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Télécharger](/docs/software/blocs/outils/makecode/telecharger)). Pour un programme à deux cartes, envoyer chaque programme sur sa carte, puis débrancher les cartes.
- Le simulateur joue lui-même une deuxième carte : voir [Essayer sans deuxième carte](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).

</MakeCode>

:::

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/radio/programmes), avec les [scénarios à plusieurs cartes](/docs/software/micropython/parcours/scenarios), et [en Arduino](/docs/software/arduino/explorer/radio/programmes).
- [Annonces et proximité](/docs/software/blocs/explorer/radio/annonces-radio#bluetooth-entre-cartes) : les blocs de radio, un par un.
- [Pile radio Bluetooth](/docs/software/preparer/pile-radio) : installer la pile radio de la carte.
