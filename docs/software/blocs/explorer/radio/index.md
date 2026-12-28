---
title: Radio et Bluetooth
sidebar_label: Radio et Bluetooth
sidebar_position: 10
description: 'La radio et le Bluetooth en blocs sur la carte STeaMi : messages par groupe, écouteur radio, annonces entre cartes, simulateur multicarte et liaison téléphone.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Messages radio',
texte: 'Envoyer un texte, un nombre ou une valeur nommée aux cartes du même groupe (0 à 255).',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et une valeur radio",
lien: '/docs/software/blocs/explorer/radio/messages-radio',
},
{
titre: 'Écouteur radio',
texte: 'Observer en direct dans le navigateur les messages radio échangés entre les cartes de la salle.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Observation des échanges radio entre cartes STeaMi",
lien: '/docs/software/blocs/explorer/radio/ecouteur-radio',
},
{
titre: 'Annonces et proximité',
texte: 'Diffuser une mesure en continu, mesurer la force du signal (RSSI), chercher les voisins et essayer en mode multicarte.',
image: '/img/software/blocs/multicarte-deux-editeurs.webp',
alt: "Deux éditeurs STeaMi côte à côte en mode multicarte",
lien: '/docs/software/blocs/explorer/radio/annonces-radio',
},
{
titre: 'Communiquer avec un téléphone',
texte: 'Publier la température comme thermomètre Bluetooth ou échanger du texte avec une application mobile.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Communication Bluetooth entre une carte STeaMi et un téléphone",
lien: '/docs/software/blocs/explorer/radio/telephone',
},
{
titre: 'Bluetooth LE avancé',
texte: 'Ce que les blocs ne couvrent pas et comment passer à MicroPython ou Arduino pour aller plus loin.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "Activités Bluetooth et passage vers MicroPython ou Arduino",
lien: '/docs/software/blocs/explorer/radio/ble-avance',
},
];

<!-- cspell:ignore multicarte rssi -->

# Radio et Bluetooth

Les blocs de radio permettent aux cartes STeaMi d'échanger sans fil entre elles, ou de dialoguer avec un téléphone, sans connexion complexe ni câblage. Ils sont dans <Selon vittascience="Communication › Bluetooth" makecode="Radio" />.

<ChoixEditeur />

## Choisir les bons blocs

<Vittascience>

| Besoin                                                                            | Page à suivre                                   | Blocs utilisés                                                                |
| --------------------------------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------------------- |
| Envoyer un message ponctuel (texte, nombre, mesure) dans un groupe                | [Messages radio](./messages-radio.md)           | Blocs **[Radio]** (`choisir le groupe`, `envoyer`, `si … est reçu`)           |
| Voir en direct les messages qui circulent dans la salle                           | [Écouteur radio](./ecouteur-radio.md)           | Composant interactif dans le navigateur + carte sonde                         |
| Diffuser une valeur en continu, mesurer la proximité ou tester dans le simulateur | [Annonces et proximité](./annonces-radio.md)    | Blocs **[Bluetooth] diffuser** / **démarrer l'écoute** + mode multicarte      |
| Lire la température ou échanger du texte avec un téléphone                        | [Communiquer avec un téléphone](./telephone.md) | **[Bluetooth] publier la température** ou **[Bluetooth] envoyer des données** |
| Aller vers des services GATT, des connexions ou l'écoute brute                    | [Bluetooth LE avancé](./ble-avance.md)          | Passage en MicroPython ou Arduino                                             |

</Vittascience>

<MakeCode>

| Besoin                                                                            | Page à suivre                                                                           | Blocs utilisés                                                                   |
| --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Envoyer un message ponctuel (texte, nombre, mesure) dans un groupe                | [Messages radio](./messages-radio.md)                                                   | **radio, choisir le groupe**, **envoyer par radio …**, **quand la radio reçoit** |
| Voir en direct les messages qui circulent dans la salle                           | [Écouteur radio](./ecouteur-radio.md)                                                   | Composant interactif dans le navigateur + carte sonde                            |
| Diffuser une valeur en continu, mesurer la proximité ou tester dans le simulateur | [Annonces et proximité](./annonces-radio.md)                                            | **annoncer …**, **nombre annoncé par …**, **signal de … (dBm)**                  |
| Lire la température sur un téléphone                                              | [Une balise](./programmes/balise.md)                                                    | **annoncer le nombre …**                                                         |
| Se connecter à un téléphone, utiliser des services GATT ou l'écoute brute         | [Communiquer avec un téléphone](./telephone.md), [Bluetooth LE avancé](./ble-avance.md) | Pas de bloc : passage à Vittascience, à MicroPython ou à Arduino                 |

</MakeCode>

## La pile radio {#la-pile-radio}

Le Bluetooth de la carte a besoin de sa pile radio, un programme installé à part dans le second cœur du microcontrôleur. Sans elle, les blocs Radio et Bluetooth échouent. Voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio) pour la vérifier et l'installer.

<Vittascience>

Les blocs Radio demandent aussi le firmware MicroPython installé par l'éditeur (voir [Installation](/docs/software/blocs/demarrer/installation)).

</Vittascience>

<MakeCode>

Le bloc **la radio est prête** vaut faux quand la pile radio manque.

</MakeCode>

## Interopérabilité entre Blocs, MicroPython et Arduino {#radio-arduino-blocs}

Une carte programmée en **Blocs**, avec Vittascience ou avec MakeCode, une carte en **MicroPython** (`steami.Radio`) et une carte en **Arduino** (`SteamiRadio`) s'entendent dans les deux sens, aussi bien pour les messages radio par groupe que pour les annonces continues.

## Les pages

<AccueilCartes cartes={cartes} />

**En faire un projet** : [Réseau de cartes qui partagent leur distance](/docs/software/blocs/projets/plusieurs/ble-steami-adv).

## Voir aussi

- La même section [en MicroPython](/docs/software/micropython/explorer/radio) et [en Arduino](/docs/software/arduino/explorer/radio).
- [Programmes Bluetooth en blocs](/docs/software/blocs/explorer/radio/programmes) : balise et détecteur de proximité.
- [À plusieurs cartes](/docs/software/blocs/projets/plusieurs) : des programmes en blocs pour plusieurs cartes.
