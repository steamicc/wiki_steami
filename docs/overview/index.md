---
sidebar_position: 1
title: "Vue d'ensemble"
description: Découvrir la carte STeaMi, ses capteurs, son écran rond, ses connecteurs et accéder à la documentation matérielle.
---

import { AccueilCartes } from '@site/src/components/AccueilSection';
import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

export const cartes = [
{
titre: 'Brochage et connecteurs',
texte: 'Connecteur micro:bit, pinces crocodile, ports I2C Qwiic/STEMMA QT et indicateurs LED.',
image: '/img/diagrams/vignette-brochage-v1c.svg',
alt: 'Face avant de la STeaMi V1c : pastilles pour pinces crocodile, connecteurs Jacdac et connecteur micro:bit',
lien: '/docs/overview/pinout',
},
{
titre: 'Révisions (V1a, V1b, V1c)',
texte: 'Identifier sa carte en un coup d’œil et comparer les différences entre releases.',
image: '/img/accueil/cartes-v1b-v1c.svg',
alt: 'Dessin des cartes STeaMi V1b et V1c côte à côte : micro-USB et écran monochrome sur la V1b, USB-C et écran couleur sur la V1c',
lien: '/docs/hardware/revisions',
},
{
titre: 'Architecture et composants',
texte: 'Microcontrôleurs, capteurs, écran, alimentation et fiches techniques détaillées.',
image: '/img/accueil/carte-v1c-dos.svg',
alt: 'Dessin de la face arrière de la STeaMi V1c : port USB-C, buzzer, bouton RESET, capteurs et connecteurs Qwiic',
lien: '/docs/hardware/',
},
{
titre: 'Schémas électroniques',
texte: 'Feuilles de schéma par bloc fonctionnel, fichiers PDF et dossiers de référence.',
image: '/img/schematics/FP0-Vue_systeme-V1c.png',
alt: 'Vue système du schéma électronique de la carte STeaMi V1c',
lien: '/docs/hardware/schematic',
},
{
titre: 'Conception et exigences',
texte: 'Exigences fonctionnelles et justifications des choix d’architecture.',
image: '/img/diagrams/architecture-v1c.svg',
alt: 'Schéma bloc de l’architecture matérielle de la STeaMi V1c',
lien: '/docs/design/',
},
{
titre: 'Fabrication et qualification',
texte: 'Préparer une carte sortie d’assemblage, installer les firmwares et la tester.',
image: '/img/diagrams/preparation-carte.svg',
alt: 'Processus de préparation et de qualification d’une carte STeaMi',
lien: '/docs/manufacturing/',
},
];

<!-- cspell:ignore arriere -->

# Vue d'ensemble de la carte STeaMi

La carte **STeaMi** est une carte programmable tout-en-un conçue pour l'éducation et le prototypage. Elle rassemble sur un seul format compact un écran rond, des capteurs de mesure, des boutons, une communication Bluetooth et une batterie rechargeable, tout en restant compatible avec les accessoires micro:bit et Qwiic/STEMMA QT.

Pour lancer un premier programme sans entrer dans les détails électroniques, voir [Premiers pas](../premiers-pas.md) ou [Programmation](../software/index.md).

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={1000} height={780} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

<DiagrammeCliquable consigne="" src="/img/diagrams/carte-v1c-face-arriere.svg" width={1000} height={720} alt="Face arrière de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, connecteur de bord, connecteur de batterie J1, capteurs ISM330DLC et LIS2MDL, buzzer, bouton Reset, connecteurs Qwiic J3 et J4." />

## Explorer la documentation matérielle

<AccueilCartes cartes={cartes} />

## Ce qu'embarque la carte

La carte existe en trois releases (**V1a**, **V1b** et **V1c**) qui partagent le même principe de fonctionnement et diffèrent surtout par l'écran, le port USB et certains capteurs d'environnement (voir [Révisions de la carte](../hardware/revisions.md)).

| Fonction               | Ce que propose la carte                                                                                                                          |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Écran rond**         | Couleur 240 × 240 pixels (V1c) ou monochrome 128 × 128 pixels (V1a et V1b)                                                                       |
| **Capteurs intégrés**  | Température, humidité, pression, distance, mouvement (accéléromètre et gyroscope), boussole, microphone (+ lumière/gestes sur V1a/V1b)           |
| **Interface physique** | 7 boutons (croix directionnelle + A, B, Menu), LED RGB et buzzer                                                                                 |
| **Sans fil**           | Bluetooth Low Energy (BLE 5.2), OpenThread et ZigBee                                                                                             |
| **Autonomie**          | Batterie LiPo rechargeable par USB (environ 1 jour en usage normal, jusqu'à 5 à 10 jours en basse consommation)                                  |
| **Connectivité & USB** | Connecteur edge micro:bit, pads crocodile, 2 ports I2C (Qwiic/STEMMA QT sur V1c, JST PH sur V1a/V1b), Jacdac, USB-C (V1c) ou micro-USB (V1a/V1b) |

## Architecture en bref

La STeaMi s'appuie sur **deux microcontrôleurs** complémentaires :

1. **Microcontrôleur applicatif (`STM32WB55RG`)** : exécute les programmes utilisateur (Blocs/MicroPython ou Arduino), pilote l'écran et les capteurs, et gère le Bluetooth.
2. **Microcontrôleur d'interface (`STM32F103CBT6`)** : assure la connexion USB, le lecteur de programmation par glisser-déposer (DAPLink), WebUSB pour programmer depuis le navigateur et l'accès à la mémoire flash de 64 Mbit.

### Schéma bloc (V1c)

<DiagrammeCliquable src="/img/diagrams/architecture-v1c.svg" width={800} height={1232} alt="Schéma bloc de la STeaMi V1c : STM32WB55RG relié à l'écran GC9A01 en SPI1, aux LED, aux boutons, au buzzer, au micro IMP34DT05 et, par le bus I2C1, aux capteurs ISM330DLC, LIS2MDL, VL53L1X et BME280, à la jauge BQ27441 et à l'expandeur MCP23009 ; STM32F103 DAPLink relié à l'USB-C, à la flash W25Q64 et au port SWD J8 ; chaîne d'alimentation BQ24075, DIO7003, TPS63000, LD3985 et AP3015" />

Ce schéma bloc représente la V1c (cliquer sur un bloc ouvre sa fiche). Celui des V1a et V1b se trouve sur la page [Architecture et caractéristiques](../hardware/index.md#schéma-bloc).

## Blocs fonctionnels

| Id   | Bloc fonctionnel                                       | Description                                                                  |
| ---- | ------------------------------------------------------ | ---------------------------------------------------------------------------- |
| FP1  | [Batterie](../design/power.md)                         | Batterie LiPo, autonomie 1 jour (standard) / 5-10 jours (basse consommation) |
| FP2  | [Chargeur de batterie](../design/power.md)             | Recharge via USB, BQ24075                                                    |
| FP3  | [Jauge de batterie](../design/power.md)                | Mesure de l'énergie restante, BQ27441 (I2C)                                  |
| FP4  | [Alimentation](../design/power.md)                     | Convertisseur DC/DC, gestion des tensions                                    |
| FP5  | [Microphone](../design/sensors.md)                     | Microphone PDM IMP34DT05                                                     |
| FP6  | [Microcontrôleur applicatif](../design/mcu-storage.md) | STM32WB55RG, Bluetooth, basse consommation                                   |
| FP7  | [Extension GPIO](../design/sensors.md)                 | MCP23009, 8 GPIO supplémentaires                                             |
| FP8  | [Interface visuelle](../design/user-interface.md)      | Écran, LEDs RGB et status                                                    |
| FP9  | [Boutons de contrôle](../design/user-interface.md)     | Boutons directionnels, reset, menu                                           |
| FP10 | [Sortie audio](../design/user-interface.md)            | Buzzer SMT-0825-S-HT-R                                                       |
| FP11 | [Interface de programmation](../design/service-usb.md) | Connecteur JTAG/SWD                                                          |
| FP12 | [Capteurs internes](../design/sensors.md)              | Distance, accélération, gyroscope, magnétomètre                              |
| FP13 | [Ports E/S spécifiques](../design/sensors.md)          | Edge connector, STEMMA, Jacdac, clips crocodile                              |
| FP14 | [Microcontrôleur interface](../design/service-usb.md)  | STM32F103, DAPLink, USB, WebUSB                                              |
| FP15 | [Mémoire flash](../design/communication.md)            | Flash SPI 64 Mbit sur le STM32F103, stockage de données                      |
