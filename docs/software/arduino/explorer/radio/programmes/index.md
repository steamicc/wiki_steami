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
image: '/img/software/arduino/activites/ble-beacon-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 27.0 en grands chiffres avec C en dessous, puis le nom STeaMi-FE37 de la carte et Annonce en cours",
lien: '/docs/software/arduino/explorer/radio/programmes/balise',
ancres: ['ble-beacon'],
},
{
titre: 'Détecteur de proximité',
texte: 'Une jauge monte quand une carte balise se rapproche.',
image: '/img/software/arduino/activites/ble-rssi-proximity-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 5s... en bas",
lien: '/docs/software/arduino/explorer/radio/programmes/proximite',
ancres: ['ble-rssi-proximity'],
},
{
titre: 'Un dialogue entre deux cartes',
texte: "Une carte se connecte à l'autre et lit la distance qu'elle mesure.",
image: '/img/software/arduino/activites/ble-steami-talk-peripheral-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : STeaMi-AB75 en haut, Aucun appareil au centre et 105mm en bas",
lien: '/docs/software/arduino/explorer/radio/programmes/dialogue',
ancres: ['ble-steami-talk-peripheral', 'ble-steami-talk-central'],
},
{
titre: 'Relevé de thermomètres Xiaomi',
texte: "La courbe des mesures d'un thermomètre du commerce, reçues par Bluetooth.",
image: '/img/software/arduino/activites/ble-thermometer-scanner-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 21.08 < et > 21.08 pour les températures minimale et maximale, T: 21.08C et 6s en bas",
lien: '/docs/software/arduino/explorer/radio/programmes/thermometres',
ancres: ['ble-thermometer-scanner'],
},
{
titre: 'Comparer la carte à un thermomètre Xiaomi',
texte: "La température et l'humidité de la carte face à une référence.",
image: '/img/software/arduino/activites/ble-thermometer-scanner-v1c.webp',
alt: "Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 21.08 < et > 21.08 pour les températures minimale et maximale, T: 21.08C et 6s en bas",
lien: '/docs/software/arduino/explorer/radio/programmes/reference',
},
];

<!-- cspell:ignore activite activites aioble pvvx rssi thermo xiaomi -->

# Programmes Bluetooth

Ces programmes font communiquer la carte avec un téléphone, un thermomètre ou une autre carte. Ils utilisent le Bluetooth Low Energy avec la bibliothèque STM32duinoBLE (voir [Radio et Bluetooth](/docs/software/arduino/explorer/radio)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55. Quand `BLE.begin()` échoue, les croquis le disent sur le moniteur série (`BLE indisponible : vérifier la pile radio de la carte`, ou un message proche selon le croquis) : vérifier la pile et l'installer au besoin, avec le bouton **Vérifier la pile radio** au-dessus du code de la page [Exemples BLE](/docs/software/arduino/reference/exemples/ble) (Chrome ou Edge) ou avec DapLink-EasyFlash (voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio)).

Les annonces sont construites octet par octet, comme celles du module `aioble` en MicroPython : une carte Arduino et une carte MicroPython se comprennent avec un même programme. Les textes à l'écran et les messages du moniteur série sont en français, comme dans les programmes MicroPython.

La balise et le détecteur de proximité existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio#bluetooth-entre-cartes)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. La carte fait la même chose, aux petits écarts près indiqués sous chaque version. Pour le détecteur de proximité, les deux versions envoient les mêmes trames : elles se comprennent entre elles, et avec les programmes MicroPython et en blocs. Sans pile radio, la version simplifiée affiche sur le moniteur série le message `E10` de la bibliothèque, au lieu de `BLE indisponible`.

<AccueilCartes cartes={cartes} />
