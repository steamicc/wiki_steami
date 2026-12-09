---
sidebar_position: 2
title: Brochage et connecteurs
description: Choisir le bon connecteur sur la carte STeaMi (micro:bit, pinces crocodile, Qwiic/STEMMA QT) et consulter le brochage complet.
---

import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';

export const cartesUsages = [
{
titre: 'Accessoires micro:bit et robots',
texte: 'Glisser le connecteur doré en bas de la carte dans un robot (ex. KS4034F) ou une carte d’extension micro:bit.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/micropython/activites/robot-ks4034f',
},
{
titre: 'Pinces crocodile, LED et servo',
texte: 'Brancher sans soudure sur les anneaux 0, 1, 2, 3V, GND ou sur les pads autour de l’écran.',
image: '/img/software/micropython/activites/led-blink-v1c.png',
alt: 'Activité LED clignotante sur STeaMi',
lien: '/docs/software/micropython/activites/led-et-servomoteur',
},
{
titre: 'Capteurs I2C externes',
texte: 'Connecter des capteurs sur les 2 ports I2C à l’arrière : Qwiic/STEMMA QT (V1c) ou JST PH (V1a/V1b).',
image: '/img/diagrams/branchement-stemma-qwiic.svg',
alt: 'Schéma de branchement d’un module externe sur le port I2C Qwiic/STEMMA QT',
lien: '/docs/overview/pinout#connecteur-stemmaqwiic-i2c',
},
];

# Brochage et connecteurs de la carte STeaMi

La carte STeaMi peut piloter des accessoires externes sans soudure grâce à son connecteur de bord compatible **micro:bit**, ses anneaux pour **pinces crocodile** et ses deux ports **I2C** à l'arrière.

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quel connecteur pour quel usage ?

<AccueilCartes cartes={cartesUsages} />

:::note Tension logique et différences de révision

- Toutes les entrées/sorties fonctionnent en **3,3 V** (ne pas appliquer 5 V sur les broches GPIO).
- Les deux ports I2C à l'arrière (`J3` et `J4`) sont au format **Qwiic / STEMMA QT** (JST SH, pas 1 mm) sur la **V1c**, et **JST PH** (pas 2 mm) sur les **V1a et V1b** (voir [Révisions de la carte](../hardware/revisions.md#connecteurs-i2c-externes-j3-j4)).

:::

Pour programmer directement les broches, pads et boutons : voir **Entrées et sorties** en [Blocs](../software/blocs/io.md), en [MicroPython](../software/micropython/io.md) ou en [Arduino](../software/arduino/io.md).

## Brochage général

Le diagramme suivant présente l'ensemble des broches de la carte STeaMi, incluant le connecteur edge (compatible micro:bit), les pads crocodile, le connecteur STEMMA/Qwiic et le port JTAG.

![Brochage de la carte STeaMi](/img/pinout/pinout_steami.svg)

## Connecteurs

Vue détaillée des connecteurs disponibles sur la carte :

![Connecteurs STeaMi](/img/pinout/connectors_steami.svg)

### Connecteur Edge (compatible micro:bit)

Le connecteur edge expose les broches P0 à P20 ainsi que l'alimentation (3V3, GND). Il est compatible avec les accessoires micro:bit.

| Broche  | Fonction            | Signal              | Pin STM32WB55 |
| ------- | ------------------- | ------------------- | ------------- |
| P0      | Analog, GPIO, Croc  | ANALOG02_EDGE       | PC4           |
| P1      | Analog, GPIO, Croc  | ANALOG04_EDGE       | PA5           |
| P2      | Analog, GPIO, Croc  | ANALOG06_EDGE       | PC5           |
| P3      | Analog, GPIO        | ANALOG01_EDGE       | PA2           |
| P4      | Analog, GPIO        | ANALOG03_EDGE       | PA4           |
| P5      | GPIO, Bouton A      | GPIO1_EDGE_BOUTON_A | PA7           |
| P6      | GPIO                | GPIO2_EDGE          | PC3           |
| P7      | GPIO, PWM           | GPIO3_EDGE          | PA9           |
| P8      | GPIO                | GPIO4_EDGE          | PA15          |
| P9      | GPIO                | GPIO5_EDGE          | PC2           |
| P10     | Analog, GPIO, PWM   | ANALOG05_EDGE       | PA6           |
| P11     | GPIO, PWM, Bouton B | GPIO6_EDGE_BOUTON_B | PA8           |
| P12     | GPIO                | GPIO7_EDGE          | PC6           |
| P13     | GPIO, SPI CLK       | SPI2_SCK_EDGE       | PB13          |
| P14     | GPIO, SPI MISO      | SPI2_MISO_EDGE      | PB14          |
| P15     | GPIO, SPI MOSI      | SPI2_MOSI_EDGE      | PB15          |
| P16     | GPIO                | GPIO8_EDGE          | PE4           |
| P17-P18 | 3V3                 | Alimentation 3.3V   | -             |
| P19     | GPIO, I2C SCL       | I2C3_SCL_EDGE       | PC0           |
| P20     | GPIO, I2C SDA       | I2C3_SDA_EDGE       | PC1           |
| P21-P22 | GND                 | Masse               | -             |

### Connecteur STEMMA/Qwiic (I2C)

Deux connecteurs JST 4 broches pour la connexion de capteurs externes via I2C : JST PH au pas de 2 mm sur la V1a et la V1b, JST SH au pas de 1 mm (compatibles Qwiic/STEMMA QT) sur la V1c. Le brochage est le même pour les trois releases.

| Broche     | Signal        |
| ---------- | ------------- |
| STEMMA_GND | GND           |
| STEMMA_3V3 | 3V3           |
| STEMMA_SDA | I2C3_SDA_EDGE |
| STEMMA_SCL | I2C3_SCL_EDGE |

### Pads crocodile

| Broche | Fonction        | Signal        |
| ------ | --------------- | ------------- |
| P0     | Analog, GPIO    | ANALOG02_EDGE |
| P1     | Analog, GPIO    | ANALOG04_EDGE |
| P2     | Analog, GPIO    | ANALOG06_EDGE |
| P24    | GPIO (Expander) | GPIO3         |
| P25    | GPIO (Expander) | GPIO4         |
| P28    | GPIO (Expander) | GPIO1         |
| P29    | GPIO (Expander) | GPIO2         |
| 3V3    | Alimentation    | 3V3           |
| GND    | Masse           | GND           |

## Indicateurs LED

![Indicateurs STeaMi](/img/pinout/indicators_steami.png)

| LED         | Signal            | Pin STM32WB55     | Description           |
| ----------- | ----------------- | ----------------- | --------------------- |
| LED_BLE     | BOOT0/LED_BLE     | PH3               | Indicateur Bluetooth  |
| LED_RED     | LED_USER_RED      | PC12              | LED utilisateur rouge |
| LED_GREEN   | LED_USER_GREEN    | PC11              | LED utilisateur verte |
| LED_BLUE    | LED_USER_BLUE     | PC10              | LED utilisateur bleue |
| LED_CHG     | LED_CHG_RED       | -                 | Indicateur de charge  |
| LED_STATUS  | LED_STLINK_STATUS | - (STM32F103 PA9) | Statut DAPLink        |
| LED_FLASH   | LED_COM_GRN       | - (STM32F103 PB1) | Activité flash        |
| LED_DAPLINK | LED_DAP_BLUE      | - (STM32F103 PA6) | Indicateur DAPLink    |

## Port JTAG

| Broche     | Signal       | Pin STM32F103 |
| ---------- | ------------ | ------------- |
| JTAG_GND   | GND          | -             |
| JTAG_VREF  | VREF         | -             |
| JTAG_SWDIO | STLINK_SWDIO | PA13          |
| JTAG_NRST  | STLINK_NRST  | NRST          |
| JTAG_SWCLK | STLINK_SWCLK | PA14          |

## Voir aussi

- [Brochage détaillé](../hardware/pin-mapping/index.md) : tables complètes des bus internes, boutons, alimentation et points de test.
- [Vue d'ensemble](./index.md) et [Révisions de la carte](../hardware/revisions.md).
