---
title: Programmes Bluetooth
sidebar_position: 6
description: 'Essayer des programmes où la carte annonce, écoute ou dialogue par Bluetooth.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Une balise',
texte: 'Annoncer sa température à tous les appareils voisins.',
image: '/img/software/micropython/activites/ble-beacon-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 21.2 en grands chiffres avec C en dessous, puis le nom STeaMi-37DE de la carte et Annonce en cours en gris",
lien: '/docs/software/micropython/explorer/radio/programmes/balise',
ancres: ['ble-beacon'],
},
{
titre: 'Détecteur de proximité',
texte: 'Une jauge monte quand une carte balise se rapproche.',
image: '/img/software/micropython/activites/ble-rssi-proximity-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 4s... en gris",
lien: '/docs/software/micropython/explorer/radio/programmes/proximite',
ancres: ['ble-rssi-proximity'],
},
{
titre: 'Un dialogue entre deux cartes',
texte: "Une carte se connecte à l'autre et lit la distance qu'elle mesure.",
image: '/img/software/micropython/activites/ble-steami-talk-peripheral-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-37DE en haut, Aucun appareil au centre et 113mm en bas",
lien: '/docs/software/micropython/explorer/radio/programmes/dialogue',
ancres: ['ble-steami-talk-peripheral', 'ble-steami-talk-central'],
},
{
titre: 'Relevé de thermomètres Xiaomi',
texte: "La courbe des mesures d'un thermomètre du commerce, reçues par Bluetooth.",
image: '/img/software/micropython/activites/ble-thermometer-scanner-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 15.22 < et > 15.22 pour les températures minimale et maximale, T: 15.22C et 6s en bas",
lien: '/docs/software/micropython/explorer/radio/programmes/thermometres',
ancres: ['ble-thermometer-scanner'],
},
{
titre: 'Comparer la carte à un thermomètre Xiaomi',
texte: "La température et l'humidité de la carte face à une référence.",
image: '/img/software/micropython/activites/ble-thermometer-scanner-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 15.22 < et > 15.22 pour les températures minimale et maximale, T: 15.22C et 6s en bas",
lien: '/docs/software/micropython/explorer/radio/programmes/reference',
},
];

<!-- cspell:ignore aioble pvvx rssi thermo xiaomi activites activite -->

# Programmes Bluetooth

Ces programmes font communiquer la carte avec un téléphone, un thermomètre ou une autre carte. Ils utilisent le Bluetooth Low Energy avec le module `aioble`, inclus dans le firmware (voir [Radio et Bluetooth](/docs/software/micropython/explorer/radio)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55 : sans elle, l'activation du Bluetooth échoue (voir [La pile radio](/docs/software/micropython/explorer/radio#la-pile-radio) et [Pile radio Bluetooth](/docs/software/preparer/pile-radio)). Les exemples Bluetooth de la bibliothèque sont présentés sur la page [Exemples BLE](/docs/software/micropython/reference/exemples/ble), avec la façon de vérifier la pile radio.

Les croquis Arduino construisent leurs annonces octet par octet, comme `aioble` : une carte MicroPython et une carte Arduino se comprennent avec un même programme. Les textes à l'écran et les messages de la console sont en français.

<AccueilCartes cartes={cartes} />
