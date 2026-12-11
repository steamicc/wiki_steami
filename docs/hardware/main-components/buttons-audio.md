---
sidebar_position: 8
title: 'Boutons et buzzer'
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

<!-- cspell:ignore arriere -->

# Boutons et buzzer

<DiagrammeCliquable consigne="Situer les boutons (face avant) et le buzzer (face arrière) ; cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={480} height={374} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

<DiagrammeCliquable consigne="" src="/img/diagrams/carte-v1c-face-arriere.svg" width={480} height={346} alt="Face arrière de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, connecteur de bord, connecteur de batterie J1, capteurs ISM330DLC et LIS2MDL, buzzer, bouton Reset, connecteurs Qwiic J3 et J4." />

## Boutons

La carte dispose de 7 boutons utilisateur (4 directions + A + B + Menu) plus un bouton Reset. Les boutons directionnels passent par l'expandeur GPIO MCP23009 pour économiser des broches MCU.

### Boutons directionnels (via MCP23009)

| Bouton | Nom          | Signal | Broche MCP23009 | PCB   |
| ------ | ------------ | ------ | --------------- | ----- |
| UP     | UP_BUTTON    | UP     | GP7             | Up    |
| DOWN   | DOWN_BUTTON  | DOWN   | GP5             | Down  |
| LEFT   | LEFT_BUTTON  | LEFT   | GP6             | Left  |
| RIGHT  | RIGHT_BUTTON | RIGHT  | GP4             | Right |

- **Composant** : ALPS SKRHABE010 (joystick 4 directions avec push central)

### Boutons A et B (GPIO directs)

| Bouton | Nom      | Signal              | Pin STM32WB55 | PCB |
| ------ | -------- | ------------------- | ------------- | --- |
| A      | A_BUTTON | GPIO1_EDGE_BOUTON_A | PA7 (= P5)    | A   |
| B      | B_BUTTON | GPIO6_EDGE_BOUTON_B | PA8 (= P11)   | B   |

- **Composant** : C&K PTS647SM38SMTR2LFS (SW5 pour A, SW4 pour B), comme le bouton Menu (SW3)

Le C&K PTS636 SM25J SMTR LFS des nomenclatures est le bouton Reset SW1, monté en face arrière.

### Bouton Menu

| Bouton | Nom         | Signal      | Pin STM32WB55 | PCB  |
| ------ | ----------- | ----------- | ------------- | ---- |
| Menu   | MENU_BUTTON | MENU_BOUTON | PA0           | Menu |

- **Fonction** : accès au menu de la carte
- **Fonction secondaire** : réveil du mode basse consommation
- **Fonction secondaire** : appairage BLE (appui long à l'allumage)

### Configuration électrique

Tous les boutons sont connectés avec des résistances de pull-up.

### Points de test associés

| Bouton  | Test Point |
| ------- | ---------- |
| UP      | TP66       |
| DOWN    | TP64       |
| LEFT    | TP65       |
| RIGHT   | TP63       |
| MENU    | TP67       |
| A (P5)  | TP69       |
| B (P11) | TP68       |

## Expandeur GPIO : MCP23009

L'expandeur MCP23009 fournit 8 GPIO supplémentaires sur le bus I2C1 interne. Il est utilisé pour les boutons directionnels et les pads crocodile.

| Caractéristique    | Détail                                                                                  |
| ------------------ | --------------------------------------------------------------------------------------- |
| Modèle             | [MCP23009-E/MG](https://www.microchip.com/en-us/product/MCP23009)                       |
| Fabricant          | Microchip                                                                               |
| Interface          | I2C (bus I2C1 interne)                                                                  |
| Adresse I2C        | 0x20 (7 bits)                                                                           |
| GPIO               | 8 (GP0-GP7)                                                                             |
| Reset              | RST_EXPANDER → PB1                                                                      |
| Interruption       | INT_EXPANDER → PB0                                                                      |
| Driver MicroPython | [mcp23009e](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/mcp23009e) |

| Broche | Pin STeaMi | Fonction                   |
| ------ | ---------- | -------------------------- |
| GP0    | P28        | GPIO (pad crocodile)       |
| GP1    | P29        | GPIO (pad crocodile)       |
| GP2    | P24        | GPIO (pad crocodile)       |
| GP3    | P25        | GPIO (pad crocodile)       |
| GP4    | RIGHT      | Bouton directionnel droit  |
| GP5    | DOWN       | Bouton directionnel bas    |
| GP6    | LEFT       | Bouton directionnel gauche |
| GP7    | UP         | Bouton directionnel haut   |

## Buzzer

| Caractéristique | Détail                              |
| --------------- | ----------------------------------- |
| Modèle          | SMT-0825-S-HT-R                     |
| Fabricant       | PUI Audio                           |
| Type            | Transducteur piézo SMD              |
| Tension         | 3.6V pic-à-pic                      |
| Signal          | BEEPER_OUT → PA11 (STM32WB55)       |
| Alimentation    | +3V3, commandé par le transistor T2 |
| Sortie          | Mono, un seul canal                 |

## Schémas

Les trois feuilles ci-dessous viennent du schéma de l'indice C (V1c), publié dans le [reference design](https://github.com/steamicc/steami-reference-design). Leur contenu est le même dans le schéma de l'indice B1 (V1b) ; seul le cartouche change.

Feuille FP9, boutons :

<a href="/img/schematics/composants/boutons-v1c.webp" target="_blank"><img src="/img/schematics/composants/boutons-v1c.webp" alt="Feuille FP9 de la V1c, sans le cartouche : le D-PAD (SW2) et les boutons MENU (SW3), B (SW4) et A (SW5), avec leurs résistances et leurs condensateurs." loading="lazy" width="2400" height="1299" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP9-Boutons, indice C (V1c) (PNG)](/img/schematics/FP9-Boutons-V1c.png), ou [en PDF](/docs/schematics/FP9-Boutons-V1c.pdf)

Feuille FP7, expandeur GPIO MCP23009 (U8) :

<a href="/img/schematics/composants/mcp23009-v1c.webp" target="_blank"><img src="/img/schematics/composants/mcp23009-v1c.webp" alt="Feuille FP7 de la V1c, sans le cartouche : l'expandeur MCP23009 (U8) sur le bus I2C, avec les lignes UP, DOWN, LEFT et RIGHT du D-PAD et GPIO1 à GPIO4." loading="lazy" width="1909" height="1026" style={{width: '100%', maxWidth: '900px', height: 'auto'}} /></a>

[Feuille de schéma FP7-Extension_GPIO, indice C (V1c) (PNG)](/img/schematics/FP7-Extension_GPIO-V1c.png), ou [en PDF](/docs/schematics/FP7-Extension_GPIO-V1c.pdf)

Feuille FP10, sortie audio (buzzer LS1, transistor T2) :

<a href="/img/schematics/composants/buzzer-v1c.webp" target="_blank"><img src="/img/schematics/composants/buzzer-v1c.webp" alt="Feuille FP10 de la V1c, sans le cartouche : le buzzer LS1, commandé par BEEPER_OUT à travers le transistor T2." loading="lazy" width="1111" height="1011" style={{width: '100%', maxWidth: '833px', height: 'auto'}} /></a>

[Feuille de schéma FP10-Sortie_audio, indice C (V1c) (PNG)](/img/schematics/FP10-Sortie_audio-V1c.png), ou [en PDF](/docs/schematics/FP10-Sortie_audio-V1c.pdf)

- [Schéma V1c (PDF) : FP9 Boutons, page 10/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)
- [Schéma V1c (PDF) : FP10 Audio, page 11/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)
- [Schéma V1c (PDF) : FP7 Extension GPIO, page 8/16](https://github.com/steamicc/steami-reference-design/blob/main/V1c-IndC/Schematic/STE01-Carte_Education-IndC-Sch%C3%A9matique.PDF)

## Voir aussi

- [Conception : Interface utilisateur](../../design/user-interface.md)
- [Pin Mapping : Points de test](../pin-mapping/test-points.md)
- [Vue d'ensemble du matériel](../index.md)
