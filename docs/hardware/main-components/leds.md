---
sidebar_position: 9
title: 'LEDs'
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

<!-- cspell:ignore arriere -->

# LEDs

<DiagrammeCliquable consigne="Situer la LED RGB sur la carte ; cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={480} height={374} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

La carte dispose de plusieurs LEDs pour le retour visuel : une LED RGB programmable par l'utilisateur, une LED Bluetooth, et des LEDs de status gérées par le processeur d'interface.

## Position et états

<img src="/img/diagrams/leds-carte.svg" alt="Face avant de la V1c et ses six LED. Au-dessus de l'écran, de gauche à droite : 1, LED_CHG, rouge, allumée pendant la charge ; 2, LED_STATUS, rouge au repos, éclairs verts pendant l'activité USB ; 3, LED_BLE, bleue, commandée par le programme (PH3). Sous l'écran, au centre : 4, LED_RBG, commandée par le programme (PC12 rouge, PC11 verte, PC10 bleue). À droite, au-dessus du bouton A : 5, LED_DAP, bleue, allumée pendant qu'un programme écrit ou efface le fichier du disque USB ; 6, LED_COM, verte, que le firmware DAPLink n'allume pas." loading="lazy" width="600" height="1002" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />

Sur la V1a et la V1b, les LED sont à la même place, à environ 1 mm près pour les trois du haut.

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

Comportement demandé par les exigences de l'[interface utilisateur](../../design/user-interface.md) :

- FCT-12 : clignotement bleu (duty cycle 50%) pendant l'appairage BLE. L'exigence demande aussi du rouge en cas d'erreur et du vert pendant la programmation, que LED_BLE, bleue, ne peut pas afficher.
- FCT-11 : extinction de toutes les LEDs indicatrices après 30 secondes quand la carte est alimentée par sa batterie.

## LEDs d'interface (STM32F103)

LEDs gérées par le processeur d'interface pour indiquer l'état du système.

| LED         | Signal            | Pin STM32F103 | Repère V1a, V1b | Repère V1c | Fonction                               | Description                                                              |
| ----------- | ----------------- | ------------- | --------------- | ---------- | -------------------------------------- | ------------------------------------------------------------------------ |
| LED_CHG     | LED_CHG_RED       | (aucune)      | LED2            | LED_CHG    | Charge de la batterie (rouge)          | Allumée pendant la charge                                                |
| LED_STATUS  | LED_STLINK_STATUS | PA9           | LED5            | LED_STATUS | Activité USB (rouge, verte)            | Rouge au repos, éclairs verts pendant l'activité USB                     |
| LED_FLASH   | LED_COM_GRN       | PB1           | LED4            | LED_COM    | Réservée (verte)                       | Le firmware DAPLink ne l'allume pas                                      |
| LED_DAPLINK | LED_DAP_BLUE      | PA6           | LED3            | LED_DAP    | Écriture dans la mémoire flash (bleue) | Allumée pendant qu'un programme écrit ou efface le fichier du disque USB |

Les repères sérigraphiés changent avec la release, mais le câblage est identique (voir [Révisions](../revisions.md#leds)).

`LED_STATUS` réunit une LED rouge et une LED verte sur une seule broche : la rouge s'allume quand PA9 est à l'état haut, la verte quand elle est à l'état bas.

## Comportement demandé par les exigences

Ce tableau reprend les exigences FCT-12 et FCT-14 de l'[interface utilisateur](../../design/user-interface.md), et non le comportement actuel des LED, décrit dans [Position et états](#position-et-états).

| LED              | État                    | Signification          |
| ---------------- | ----------------------- | ---------------------- |
| LED alimentation | Verte fixe              | Alimentation connectée |
| LED alimentation | Verte clignotante (50%) | Batterie faible        |
| LED BLE          | Bleue clignotante (50%) | Appairage en cours     |

## Composants LED

| Composant                     | Référence    | Couleur    | Quantité |
| ----------------------------- | ------------ | ---------- | -------- |
| Wurth 150060RS75000           | LED 0603     | Rouge      | 1        |
| Wurth 150060BS75000           | LED 0603     | Bleu       | 2        |
| Wurth 150060VS75000           | LED 0603     | Vert       | 1        |
| Kingbright APHBM2012LSURKZGKC | LED bicolore | Rouge/Vert | 1        |
| Wurth 150505M173300           | LED RGB 5050 | RGB        | 1        |

## Schémas

LED RGB utilisateur et LED Bluetooth :

<a href="/img/schematics/composants/leds-user-v1c.webp" target="_blank"><img src="/img/schematics/composants/leds-user-v1c.webp" alt="Partie LED utilisateur de la feuille FP8 de la V1c : la LED RGB (LED_RBG sur le schéma) et la LED Bluetooth LED_BLE, avec leurs résistances." loading="lazy" width="1184" height="616" style={{width: '100%', maxWidth: '888px', height: 'auto'}} /></a>

LED d'état (charge et interface USB) :

<a href="/img/schematics/composants/leds-status-v1c.webp" target="_blank"><img src="/img/schematics/composants/leds-status-v1c.webp" alt="Partie LED d'état de la feuille FP8 de la V1c : LED CHG, LED DAP (LED_DAP et LED_COM) et LED STLINK." loading="lazy" width="1208" height="1049" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille FP8 entière, en PDF](/docs/schematics/FP8-Display_LEDs-V1c.pdf). C'est la page 9 sur 16 du [schéma complet de la V1c](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF).

## Voir aussi

- [Conception : Interface utilisateur](../../design/user-interface.md)
- [Vue d'ensemble du matériel](../index.md)
