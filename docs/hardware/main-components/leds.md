---
sidebar_position: 9
title: 'LEDs'
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

<!-- cspell:ignore arriere -->

# LEDs

<DiagrammeCliquable consigne="Situer la LED RGB sur la carte ; cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={480} height={374} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

La carte dispose de plusieurs LEDs pour le retour visuel : une LED RGB programmable par l'utilisateur, une LED Bluetooth, et des LEDs de status gérées par le processeur d'interface.

## LED RGB utilisateur

LED programmable par l'utilisateur pour afficher des informations visuelles.

| Caractéristique | Détail                |
| --------------- | --------------------- |
| Composant       | Wurth 150505M173300   |
| Type            | LED RGB SMD 5050      |
| LED_RED         | LED_USER_RED → PC12   |
| LED_GREEN       | LED_USER_GREEN → PC11 |
| LED_BLUE        | LED_USER_BLUE → PC10  |

## LED Bluetooth

Indique l'état de la connexion Bluetooth (clignotement pendant l'appairage).

| Caractéristique | Détail                                              |
| --------------- | --------------------------------------------------- |
| Signal          | LED_BLE (BOOT0/LED_BLE) → PH3                       |
| Comportement    | Clignotement 50% duty cycle pendant l'appairage BLE |

## LEDs d'interface (STM32F103)

LEDs gérées par le processeur d'interface pour indiquer l'état du système.

| LED         | Signal            | Pin STM32F103 | Fonction                    |
| ----------- | ----------------- | ------------- | --------------------------- |
| LED_CHG     | LED_CHG_RED       | (aucune)      | Charge de la batterie       |
| LED_STATUS  | LED_STLINK_STATUS | PA9           | Status système (verte)      |
| LED_FLASH   | LED_COM_GRN       | PB1           | Communication flash (verte) |
| LED_DAPLINK | LED_DAP_BLUE      | PA6           | Activité DAPLink (bleue)    |

## Comportement des LEDs système

| LED              | État                    | Signification          |
| ---------------- | ----------------------- | ---------------------- |
| LED alimentation | Verte fixe              | Alimentation connectée |
| LED alimentation | Verte clignotante (50%) | Batterie faible        |
| LED BLE          | Bleue clignotante (50%) | Appairage en cours     |
| LED charge       | Rouge                   | Batterie en charge     |

## Schémas

[Feuille de schéma FP8-Display_LEDs, indice C (V1c) (PNG)](/img/schematics/FP8-Display_LEDs-V1c.png), ou [en PDF](/docs/schematics/FP8-Display_LEDs-V1c.pdf)

- [Schéma V1c (PDF) : FP8, page 9/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Conception : Interface utilisateur](../../design/user-interface.md)
- [Pin Mapping : LEDs](../pin-mapping/leds.md)
- [Vue d'ensemble du matériel](../index.md)
