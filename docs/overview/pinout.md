---
sidebar_position: 2
title: Brochage et connecteurs
description: Choisir le bon connecteur sur la carte STeaMi (micro:bit, pinces crocodile, Qwiic/STEMMA QT) et consulter le brochage complet.
---

import TOCInline from '@theme/TOCInline';
import { AccueilCartes } from '@site/src/components/AccueilSection';
import { FigureBrochage, TableauBrochesEdge } from '@site/src/components/BrochageEdge';

export const cartesUsages = [
{
titre: 'Accessoires micro:bit et robots',
texte: 'Glisser le connecteur doré en bas de la carte dans un robot (ex. KS4034F) ou une carte d’extension micro:bit.',
image: '/img/diagrams/edge-connector.svg',
alt: 'Schéma du connecteur de bord compatible micro:bit de la carte STeaMi',
lien: '/docs/software/micropython/parcours/robot',
},
{
titre: 'Pinces crocodile, LED et servo',
texte: 'Brancher sans soudure sur les anneaux 0, 1, 2, 3V, GND ou sur les pads autour de l’écran.',
image: '/img/software/micropython/activites/led-blink-v1c.webp',
alt: 'Activité LED clignotante sur STeaMi',
lien: '/docs/software/micropython/explorer/led-boutons/leds',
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

Pour programmer directement les broches, pads et boutons : voir **Entrées et sorties** en [Blocs](../software/blocs/explorer/led-boutons/index.md), en [MicroPython](../software/micropython/explorer/led-boutons/index.md) ou en [Arduino](../software/arduino/explorer/led-boutons/index.md).

## Brochage du connecteur de bord

Le connecteur de bord, au bas de la carte, est compatible avec la **micro:bit** : 25 contacts, dont 5 gros anneaux (0, 1, 2, 3V et GND) et 20 petits contacts. Le brochage est le même sur les trois releases ; le schéma ci-dessous montre la V1c.

<FigureBrochage
  clair="/img/diagrams/brochage-edge-v1c.svg"
  sombre="/img/diagrams/brochage-edge-v1c-sombre.svg"
  alt="Brochage du connecteur de bord de la STeaMi V1c : les 25 contacts dans l'ordre physique, avec pour chacun son nom, ses fonctions (analogique, GPIO, PWM, SPI2, I2C3, bouton partagé, alimentation, masse) et sa broche STM32WB55. Les anneaux pour pince crocodile sont P0, P1, P2, 3V3 et GND."
  resume="Les contacts de gauche à droite sur la carte, vue côté écran."
  largeurMax={610}
/>

### Les gros anneaux

Les cinq gros anneaux se prennent avec des **pinces crocodile**, sans soudure.

| Anneau  | Rôle                                     |
| ------- | ---------------------------------------- |
| **0**   | Entrée analogique ou GPIO numérique (P0) |
| **1**   | Entrée analogique ou GPIO numérique (P1) |
| **2**   | Entrée analogique ou GPIO numérique (P2) |
| **3V**  | Alimentation 3,3 V                       |
| **GND** | Masse (0 V)                              |

:::danger Ne jamais relier 3V et GND

**Ne jamais relier l'anneau 3V (ou un contact 3V3) à l'anneau GND (ou à un contact GND)** : c'est un court-circuit de l'alimentation de la carte.

:::

### Les petites broches

Les petits contacts se prennent par le **connecteur de bord**, dans un robot ou une carte d'extension micro:bit. Ceux qui partagent un composant ou un bus de la carte sont signalés.

<TableauBrochesEdge />

Les noms de signaux et les broches du microcontrôleur de chaque contact sont dans le schéma détaillé ci-dessous et dans [Broches Edge Connector](../hardware/main-components/connectors/edge-connector.md).

### Conseils d'usage

- **Pinces crocodile** : réserver les gros anneaux (0, 1, 2, 3V, GND) ; les petits contacts sont trop rapprochés pour une pince.
- **Connecteur de bord** : utiliser les petites broches avec un accessoire micro:bit (robot, carte d'extension, câble de prolongation).
- **Tension** : toutes les entrées/sorties sont en 3,3 V, ne jamais appliquer 5 V.
- **Boutons A et B** : P5 et P11 sont partagées avec les boutons A et B de la carte.

### Détail par contact

Le schéma suivant ajoute le signal du schéma électrique de chaque contact.

<FigureBrochage
  clair="/img/diagrams/edge-connector.svg"
  alt="Connecteur edge de la STeaMi V1c : les 25 contacts de gauche à droite avec la broche du STM32WB55, les fonctions et le signal du schéma électrique de chacun."
  resume="Contacts, broches du STM32WB55, fonctions et signaux."
  largeurMax={720}
/>

## Autres connecteurs

### Connecteur STEMMA/Qwiic (I2C)

Deux connecteurs JST 4 broches pour la connexion de capteurs externes via I2C : JST PH au pas de 2 mm sur la V1a et la V1b, JST SH au pas de 1 mm (compatibles Qwiic/STEMMA QT) sur la V1c. Le brochage est le même pour les trois releases.

| Broche     | Signal        |
| ---------- | ------------- |
| STEMMA_GND | GND           |
| STEMMA_3V3 | 3V3           |
| STEMMA_SDA | I2C3_SDA_EDGE |
| STEMMA_SCL | I2C3_SCL_EDGE |

### Pads crocodile et anneaux

Les anneaux 0, 1, 2, 3V et GND du connecteur de bord, plus les pads P24, P25, P28 et P29 du GPIO expander (MCP23009) autour de l'écran.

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

### Connecteur Jacdac

Trois broches : DATA, PWR (5V_JD_PWR, alimentation 5 V pour modules Jacdac) et GND. Détails dans [Jacdac](../hardware/main-components/connectors/jacdac.md).

## Indicateurs LED

![Photo de la STeaMi V1c, écran allumé sur deux yeux jaunes en arc de cercle, avec l'emplacement des LED du tableau : LED_CHG et LED_STATUS en haut à gauche de l'écran, LED_BLE juste à côté, la LED RGB sous l'écran, LED_DAPLINK et LED_FLASH à droite au-dessus du bouton A](/img/pinout/indicateurs-v1c.webp)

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

## Port JTAG (SWD, J8)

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
