---
title: Communication
sidebar_position: 8
description: Écrire dans la console, tracer un graphique, jouer un son sur l'ordinateur, faire communiquer des cartes en Bluetooth et envoyer des données à un téléphone avec les blocs de la carte STeaMi.
---

<!-- cspell:ignore multicarte -->

import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartes = [
{
titre: 'Radio et Bluetooth',
texte: 'Messages radio par groupe, écouteur radio, annonces entre cartes, simulateur multicarte et liaison téléphone.',
image: '/img/software/micropython/activites/ble-steami-adv-v1c.webp',
alt: "L'écran de la carte STeaMi V1c affiche son nom Bluetooth et la valeur qu'elle annonce, Moi : 112",
lien: '/docs/software/blocs/communication/radio-bluetooth',
ancres: ['bluetooth-low-energy', 'la-pile-radio', 'bluetooth-entre-cartes', 'chercher-les-appareils-voisins', 'essayer-sans-deuxieme-carte', 'limites-bluetooth', 'liaison-avec-un-telephone', 'aller-plus-loin'],
},
{
titre: 'Bus I2C',
texte: "Le bus interne des capteurs et le bus externe, qui n'a pas de bloc.",
image: '/img/diagrams/bus-i2c-v1c.svg',
alt: "Schéma du bus I2C interne de la V1c : le microcontrôleur, les capteurs, l'expandeur et le pont DAPLink, avec leurs adresses",
lien: '/docs/software/blocs/communication/i2c',
ancres: ['bus-i2c'],
},
{
titre: 'Bus SPI',
texte: "Le bus SPI interne de l'écran et le bus SPI externe, qui n'a pas de bloc.",
image: '/img/diagrams/ecran-spi-v1c.svg',
alt: "Schéma du bus SPI1 de la V1c entre le microcontrôleur et l'écran GC9A01, avec les signaux SCK, MOSI et CS",
lien: '/docs/software/blocs/communication/spi',
ancres: ['bus-spi'],
},
{
titre: 'Liaisons série (UART)',
texte: "Le connecteur Jacdac, la console, le graphique et le son sur l'ordinateur.",
image: '/img/software/communication/jacdac-v1c.webp',
alt: "Le connecteur Jacdac de la carte STeaMi V1c : trois pistes dorées sur le bord gauche de la carte, à côté de l'écran",
lien: '/docs/software/blocs/communication/uart',
ancres: ['liaisons-série-uart', 'connecteur-jacdac-usart1', 'console-série-lpuart1'],
},
];

<!-- cspell:ignore deuxieme jacdac usart lpuart -->

# Communication : console, graphique et Bluetooth

## Les liaisons de la carte

| Liaison                     | Blocs (Communication)           | Page MicroPython                                                                                    |
| --------------------------- | ------------------------------- | --------------------------------------------------------------------------------------------------- |
| Câble USB : console du site | Connexion série                 | [Console série](/docs/software/micropython/communication/uart#console-série-lpuart1)                |
| Radio entre cartes          | Radio / Bluetooth : blocs Radio | [Radio et Bluetooth](/docs/software/micropython/communication/radio-bluetooth)                      |
| Bluetooth avec un téléphone | Bluetooth : envoyer des données | [Communiquer avec un téléphone](/docs/software/micropython/communication/radio-bluetooth/telephone) |

Les bus I2C et SPI et la liaison Jacdac n'ont pas de bloc : ils se programment en MicroPython.

## Les pages

<AccueilCartes cartes={cartes} />

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/communication) et [en Arduino](/docs/software/arduino/communication).
- [Communication en MicroPython](/docs/software/micropython/communication) : la pile radio, les bus I2C et SPI, les liaisons série.
- [Activités Bluetooth en blocs](/docs/software/blocs/activites/bluetooth) : balise, proximité, réseau de cartes et scénarios à plusieurs cartes.
- [Activités Bluetooth en MicroPython](/docs/software/micropython/activites/bluetooth).
