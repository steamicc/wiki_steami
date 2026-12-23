---
title: Radio et Bluetooth
sidebar_label: Radio et Bluetooth
sidebar_position: 10
description: 'La radio et le Bluetooth de la carte STeaMi en MicroPython : messages par groupe, écouteur radio, annonces entre cartes, téléphone et Bluetooth LE avancé.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Messages radio',
texte: 'Envoyer un texte, un nombre ou une valeur nommée aux cartes du même groupe (0 à 255), sans connexion.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et une valeur radio",
lien: '/docs/software/micropython/explorer/radio/messages-radio',
},
{
titre: 'Écouteur radio',
texte: 'Observer en direct dans le navigateur les messages radio échangés entre les cartes de la salle.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Observation des échanges radio entre cartes STeaMi",
lien: '/docs/software/micropython/explorer/radio/ecouteur-radio',
},
{
titre: 'Annonces et proximité',
texte: 'Diffuser un état en continu, écouter plusieurs cartes, mesurer la force du signal (RSSI) et chercher les voisins.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et la valeur qu'elle annonce, Moi : 112",
lien: '/docs/software/micropython/explorer/radio/annonces-radio',
},
{
titre: 'Communiquer avec un téléphone',
texte: 'Publier la température comme thermomètre Bluetooth standard, lisible depuis une application mobile.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Communication Bluetooth entre une carte STeaMi et un téléphone",
lien: '/docs/software/micropython/explorer/radio/telephone',
},
{
titre: 'Bluetooth LE avancé',
texte: 'Écoute brute des trames radio, programmation directe avec aioble et asyncio, services GATT et activités BLE.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Exemples et activités Bluetooth Low Energy avancés sur la STeaMi",
lien: '/docs/software/micropython/explorer/radio/ble-avance',
},
];

<!-- cspell:ignore aioble asyncio rssi rfcore -->

# Radio et Bluetooth

La carte STeaMi dispose d'une radio Bluetooth Low Energy intégrée au microcontrôleur STM32WB55. Elle permet à plusieurs cartes de communiquer sans fil entre elles, ou de dialoguer avec un téléphone ou un ordinateur.

Pour les échanges entre cartes, la classe `steami.Radio` (incluse dans le firmware MicroPython) cache toute la complexité du Bluetooth : pas de connexion à gérer, pas d'appairage, et pas besoin d'`asyncio`.

## Choisir la bonne approche

| Besoin                                                              | Page à suivre                                   | Ce qui est utilisé                                              |
| ------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------------------------------- |
| Envoyer un message ponctuel (texte, nombre, mesure) dans un groupe  | [Messages radio](./messages-radio.md)           | `steami.Radio` (`set_group`, `send`, `send_value`, `receive`)   |
| Voir en direct les messages qui circulent dans la salle             | [Écouteur radio](./ecouteur-radio.md)           | Composant interactif dans le navigateur + carte sonde           |
| Diffuser une valeur en continu ou mesurer la proximité (RSSI)       | [Annonces et proximité](./annonces-radio.md)    | `steami.Radio` (`advertise`, `listen`, `value`, `rssi`, `scan`) |
| Lire la température de la carte sur un téléphone                    | [Communiquer avec un téléphone](./telephone.md) | `aioble` (service Environmental Sensing `0x181A`)               |
| Écouter les trames brutes, créer des services GATT ou une connexion | [Bluetooth LE avancé](./ble-avance.md)          | `Radio.sniff()`, `aioble`, `asyncio`, `bluetooth`               |

## La pile radio {#la-pile-radio}

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, l'activation du Bluetooth échoue (`radio.begin()` renvoie `False` avec le code `E10`). Installer la pile **BLE HCI Layer** et vérifier la version installée avec `stm.rfcore_fw_version(1)` : voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio).

Changer de firmware MicroPython ou [installer MicroPython depuis le wiki](/docs/software/micropython/demarrer/premier-essai#3-installer-micropython-si-la-carte-le-demande) n'efface pas la pile radio.

## Interopérabilité entre Blocs, MicroPython et Arduino {#radio-arduino-blocs}

`steami.Radio` utilise le même format sur les ondes que la classe [`SteamiRadio`](/docs/software/arduino/explorer/radio) en Arduino et que les [blocs Radio](/docs/software/blocs/explorer/radio) de l'éditeur Vittascience :

- une carte programmée en **MicroPython**, une carte en **Arduino** et une carte en **Blocs** s'entendent dans les deux sens, aussi bien pour les messages radio que pour les annonces continues ;
- une même carte garde le même nom radio (`STeaMi-` suivi de 4 caractères hexadécimaux, par exemple `STeaMi-37DE`) quel que soit le langage utilisé.

## Les pages

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Pierre, feuille, ciseaux](/docs/software/micropython/projets/jeux/pierre-feuille-ciseaux), [La patate chaude](/docs/software/micropython/projets/plusieurs/patate-chaude), [Chasse au trésor chaud-froid](/docs/software/micropython/projets/plusieurs/ble-hot-cold).

## Voir aussi

- La même section [en Blocs](/docs/software/blocs/explorer/radio) et [en Arduino](/docs/software/arduino/explorer/radio).
- [Programmes Bluetooth en MicroPython](/docs/software/micropython/explorer/radio/programmes) : balise, proximité, dialogue entre deux cartes, thermomètres.
- [À plusieurs cartes](/docs/software/micropython/projets/plusieurs) : chaud-froid, trilatération et relevé du signal dans une salle.
- [Exemples BLE](/docs/software/micropython/reference/exemples/ble) : les exemples Bluetooth de la bibliothèque.
