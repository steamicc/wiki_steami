---
title: Radio et Bluetooth
sidebar_label: Radio et Bluetooth
sidebar_position: 10
description: 'La radio et le Bluetooth de la carte STeaMi en Arduino : messages par groupe avec SteamiRadio, écouteur radio, annonces entre cartes, téléphone et STM32duinoBLE.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Messages radio',
texte: 'Envoyer un texte, un nombre ou une valeur nommée aux cartes du même groupe (0 à 255) avec SteamiRadio.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et une valeur radio",
lien: '/docs/software/arduino/explorer/radio/messages-radio',
},
{
titre: 'Écouteur radio',
texte: 'Observer en direct dans le navigateur les messages radio échangés entre les cartes de la salle.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Observation des échanges radio entre cartes STeaMi",
lien: '/docs/software/arduino/explorer/radio/ecouteur-radio',
},
{
titre: 'Annonces et proximité',
texte: 'Diffuser un état en continu, écouter plusieurs cartes, mesurer la force du signal (RSSI) et chercher les voisins.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et la valeur qu'elle annonce, Moi : 112",
lien: '/docs/software/arduino/explorer/radio/annonces-radio',
},
{
titre: 'Communiquer avec un téléphone',
texte: 'Publier la température comme thermomètre Bluetooth standard, lisible depuis une application mobile.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Communication Bluetooth entre une carte STeaMi et un téléphone",
lien: '/docs/software/arduino/explorer/radio/telephone',
},
{
titre: 'Bluetooth LE avancé',
texte: 'Écoute brute des trames radio, programmation directe avec STM32duinoBLE, services GATT et activités BLE.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Exemples et activités Bluetooth Low Energy avancés sur la STeaMi",
lien: '/docs/software/arduino/explorer/radio/ble-avance',
},
];

<!-- cspell:ignore rssi -->

# Radio et Bluetooth

La carte STeaMi dispose d'une radio Bluetooth Low Energy intégrée au STM32WB55. En Arduino, elle s'appuie sur la bibliothèque **STM32duinoBLE** (proposée automatiquement à l'installation de STeaMi, et déjà déclarée dans `platformio.ini`).

Pour communiquer entre cartes, la classe `SteamiRadio` de la bibliothèque STeaMi cache toute la complexité du Bluetooth : pas de connexion à gérer, pas d'appairage, et compatibilité complète avec les cartes programmées en MicroPython ou en Blocs.

## Choisir la bonne approche

| Besoin                                                              | Page à suivre                                   | Ce qui est utilisé                                             |
| ------------------------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------- |
| Envoyer un message ponctuel (texte, nombre, mesure) dans un groupe  | [Messages radio](./messages-radio.md)           | `SteamiRadio` (`setGroup`, `send`, `sendValue`, `receive`)     |
| Voir en direct les messages qui circulent dans la salle             | [Écouteur radio](./ecouteur-radio.md)           | Composant interactif dans le navigateur + carte sonde          |
| Diffuser une valeur en continu ou mesurer la proximité (RSSI)       | [Annonces et proximité](./annonces-radio.md)    | `SteamiRadio` (`advertise`, `listen`, `value`, `rssi`, `scan`) |
| Lire la température de la carte sur un téléphone                    | [Communiquer avec un téléphone](./telephone.md) | `STM32duinoBLE` (service Environmental Sensing `0x181A`)       |
| Écouter les trames brutes, créer des services GATT ou une connexion | [Bluetooth LE avancé](./ble-avance.md)          | `SteamiRadio::sniff()`, objet `BLE` (`STM32duinoBLE`)          |

## Prérequis pour `SteamiRadio` {#prerequis-steamiradio}

Pour utiliser `SteamiRadio` dans un croquis :

- installer **STM32duinoBLE** (proposée avec la bibliothèque STeaMi dans l'Arduino IDE, déjà présente dans PlatformIO) ;
- avoir une bibliothèque STeaMi à jour (voir [Installation](/docs/software/arduino/demarrer/installation)) : une compilation qui s'arrête sur `SteamiRadio.h: No such file or directory` signale une bibliothèque trop ancienne ;
- inclure `<SteamiRadio.h>` en plus de `<STeaMi.h>`. `STeaMi.h` ne l'inclut pas : STM32duinoBLE ajoute environ 40 Ko de flash à chaque croquis qui l'inclut, et les croquis sans radio s'en passent ainsi.

## La pile radio {#la-pile-radio}

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, le Bluetooth ne démarre pas : `BLE.begin()` renvoie `0` et `radio.begin()` renvoie `false` avec le message `E10`. Dans ce cas, vérifier la pile et l'installer au besoin : voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio). Téléverser un croquis n'efface pas la pile radio.

## Interopérabilité entre Arduino, MicroPython et Blocs {#radio-arduino-blocs}

`SteamiRadio` utilise le même format sur les ondes que `steami.Radio` en [MicroPython](/docs/software/micropython/explorer/radio) et que les [blocs Radio](/docs/software/blocs/explorer/radio) :

- une carte en **Arduino**, une carte en **MicroPython** et une carte en **Blocs** s'entendent dans les deux sens, aussi bien pour les messages radio que pour les annonces continues ;
- une même carte garde le même nom radio (`STeaMi-` suivi de 4 caractères hexadécimaux, par exemple `STeaMi-37DE`) quel que soit le langage.

## Les pages

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Chasse au trésor chaud-froid](/docs/software/arduino/projets/plusieurs/ble-hot-cold), [Réseau de cartes qui partagent leur distance](/docs/software/arduino/projets/plusieurs/ble-steami-adv).

## Voir aussi

- La même section [en Blocs](/docs/software/blocs/explorer/radio) et [en MicroPython](/docs/software/micropython/explorer/radio).
- [Programmes Bluetooth en Arduino](/docs/software/arduino/explorer/radio/programmes) : balise, proximité, dialogue entre deux cartes, thermomètres.
- [À plusieurs cartes](/docs/software/arduino/projets/plusieurs) : chaud-froid, trilatération et relevé du signal dans une salle.
- [Exemples BLE](/docs/software/arduino/reference/exemples/ble) : les exemples Bluetooth de la bibliothèque.
