---
title: Broches et bus
sidebar_position: 9
description: 'Utiliser les broches et les liaisons de la carte STeaMi avec les blocs.'
---

import { AccueilCartes } from '@site/src/components/AccueilSection';

<!-- cspell:ignore multicarte -->

export const cartes = [
{
titre: 'Broches du connecteur edge',
texte: 'Lire et commander les broches P0 à P16 avec les blocs.',
image: '/img/software/io/broches-v1c.webp',
alt: 'Le connecteur edge de la carte STeaMi V1c : les cinq grandes pastilles percées et les contacts fins dorés, avec leurs noms imprimés au-dessus',
lien: '/docs/software/blocs/explorer/broches/connecteur',
},
{
titre: 'Liaisons série (UART)',
texte: 'Le connecteur Jacdac, la console et le graphique.',
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran",
lien: '/docs/software/blocs/explorer/broches/uart',
ancres: ['liaisons-série-uart', 'connecteur-jacdac-usart1', 'console-série-lpuart1'],
},
];

<!-- cspell:ignore deuxieme jacdac usart lpuart -->

# Broches et bus

<ChoixEditeur />

## Les liaisons de la carte

<Vittascience>

| Liaison                     | Blocs (Communication)           | Page MicroPython                                                                        |
| --------------------------- | ------------------------------- | --------------------------------------------------------------------------------------- |
| Câble USB : console du site | Connexion série                 | [Console série](/docs/software/micropython/explorer/broches/uart#console-série-lpuart1) |
| Radio entre cartes          | Radio / Bluetooth : blocs Radio | [Radio et Bluetooth](/docs/software/micropython/explorer/radio)                         |
| Bluetooth avec un téléphone | Bluetooth : envoyer des données | [Communiquer avec un téléphone](/docs/software/micropython/explorer/radio/telephone)    |

Les blocs des broches du connecteur edge sont dans **Entrées/Sorties › Broches**. Les bus I2C et SPI et la liaison Jacdac n'ont pas de bloc : ils se programment en MicroPython.

</Vittascience>

<MakeCode>

| Liaison                          | Catégorie de blocs              | Page MicroPython                                                                               |
| -------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------- |
| Câble USB : console et graphique | Données                         | [Console série](/docs/software/micropython/explorer/broches/uart#console-série-lpuart1)        |
| Radio entre cartes               | Radio                           | [Radio et Bluetooth](/docs/software/micropython/explorer/radio)                                |
| Modules Jacdac                   | Extensions, à ajouter au projet | [Connecteur Jacdac](/docs/software/micropython/explorer/broches/uart#connecteur-jacdac-usart1) |

Les blocs des broches du connecteur edge sont dans **Broches**. Les bus I2C et SPI, et le Bluetooth avec un téléphone, n'ont pas de bloc : ils se programment en MicroPython.

</MakeCode>

## Les pages

<AccueilCartes cartes={cartes} />

## Bus I2C {#bus-i2c}

La carte a deux bus I2C : le bus interne, qui relie les capteurs, et le bus externe, pour les modules branchés sur la carte. Les blocs des capteurs passent par le bus interne sans qu'il y ait rien à régler. Aucun bloc n'échange de données sur le bus lui-même : voir [Bus I2C](/docs/software/micropython/explorer/broches/i2c) en MicroPython.

## Bus SPI {#bus-spi}

Le bus SPI interne relie l'écran, que les blocs d'affichage pilotent. Le bus SPI externe, sur les broches P13 à P16, n'a pas de bloc : voir [Bus SPI](/docs/software/micropython/explorer/broches/spi) en MicroPython.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/broches) et [en Arduino](/docs/software/arduino/explorer/broches).
- [Animer un servomoteur](/docs/software/blocs/apprendre/montages/servomoteur) : brancher un servomoteur et le faire tourner, pas à pas.
- [Programmes Bluetooth en blocs](/docs/software/blocs/explorer/radio/programmes) : balise et détecteur de proximité.
- [Programmes Bluetooth en MicroPython](/docs/software/micropython/explorer/radio/programmes).
