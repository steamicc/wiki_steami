---
sidebar_position: 1
title: 'Edge connector'
---

import TOCInline from '@theme/TOCInline';
import { FigureBrochage, TableauBrochesEdge } from '@site/src/components/BrochageEdge';

# Connecteur Edge (micro:bit compatible)

Le connecteur edge, au bas de la carte, reprend le format du connecteur de la **micro:bit** : 25 contacts, dont 5 gros anneaux (0, 1, 2, 3V et GND) et 20 petits contacts. Il donne accès aux broches P0 à P20 du STM32WB55 et accepte les accessoires prévus pour la micro:bit : robots, cartes d'extension, câbles de prolongation. Le brochage est le même sur les trois releases ; les schémas de cette page montrent la V1c.

<TOCInline toc={toc} maxHeadingLevel={2} />

<FigureBrochage
  clair="/img/diagrams/brochage-edge-v1c.svg"
  sombre="/img/diagrams/brochage-edge-v1c-sombre.svg"
  alt="Brochage du connecteur de bord de la STeaMi V1c : les 25 contacts dans l'ordre physique, avec pour chacun son nom, ses fonctions (analogique, GPIO, PWM, SPI2, I2C3, bouton partagé, alimentation, masse) et sa broche STM32WB55. Les anneaux pour pince crocodile sont P0, P1, P2, 3V3 et GND."
  resume="Les contacts de gauche à droite sur la carte, vue côté écran."
  largeurMax={610}
/>

## Deux sortes de contacts

**Les cinq gros anneaux** (0, 1, 2, 3V et GND) se prennent avec des pinces crocodile, sans soudure. Les anneaux 0, 1 et 2 sont des entrées analogiques ou des GPIO numériques (P0, P1 et P2) ; 3V donne l'alimentation 3,3 V et GND la masse.

**Les 20 petits contacts** se prennent par le connecteur de bord d'un accessoire micro:bit. Ils sont trop rapprochés pour une pince crocodile.

:::danger Ne jamais relier 3V et GND

Relier l'anneau 3V (ou un contact 3V3) à l'anneau GND (ou à un contact GND) met l'alimentation de la carte en court-circuit.

:::

Toutes les entrées et sorties du connecteur fonctionnent en **3,3 V** : ne jamais y appliquer 5 V.

## Fonctions des contacts

<TableauBrochesEdge />

| Fonction            | Contacts                                           | Périphérique du STM32WB55                        |
| ------------------- | -------------------------------------------------- | ------------------------------------------------ |
| Entrées analogiques | P0, P1, P2, P3, P4, P10                            | ADC                                              |
| Sorties PWM         | P7, P10, P11                                       | TIM1 (P7, P11) et TIM16 (P10)                    |
| Bus SPI externe     | P13 (SCK), P14 (MISO), P15 (MOSI)                  | SPI2                                             |
| Bus I2C externe     | P19 (SCL), P20 (SDA)                               | I2C3, partagé avec le connecteur STEMMA QT/Qwiic |
| Alimentation        | 3V3 (anneau et P17, P18), GND (anneau et P21, P22) | -                                                |

### Contacts partagés

- **P5 et P11** sont reliés aux **boutons A et B** de la carte. Le contact et le bouton sont la même broche du STM32WB55 (PA7 et PA8) : un appui change le niveau lu sur le contact, et un accessoire qui pilote ce contact fausse la lecture du bouton. Les utiliser pour autre chose demande de laisser les boutons de côté.
- **P7 et P11** produisent leur PWM avec le compteur **TIM1**, qui sert aussi au **buzzer** (PA11) : un son et une sortie PWM sur ces broches se partagent sa fréquence. **P10**, sur TIM16, n'a pas ce partage : c'est la broche à préférer pour un servomoteur ou un PWM régulier.
- **P19 et P20** forment le bus I2C3, le même que celui du connecteur [STEMMA QT/Qwiic](./stemma-qwiic.md) : un module branché sur l'un se voit aussi sur l'autre, à la même adresse.

Les noms des signaux du schéma électrique (`ANALOG02_EDGE`, `SPI2_SCK_EDGE`…) sont donnés dans les tableaux par groupe de broches, en fin de page.

## Selon la release

Le brochage est le même sur la V1a, la V1b et la V1c. Les cartes V1b de série (circuit imprimé B2) et les V1c ont un connecteur de bord à doigts dorés (voir [Révisions de la carte](../../revisions.md)).

## La console série ne sort pas sur le connecteur

La liaison série de la carte (`SERIAL_TX` et `SERIAL_RX`) ne sort pas sur le connecteur edge : elle relie le STM32WB55 au STM32F103 (DAPLink). Le net `T_UART2` du schéma correspond au périphérique LPUART1 du STM32WB55, qui porte la console série (REPL MicroPython, `Serial` en Arduino), et à l'USART2 du STM32F103 (voir [STM32F103](../stm32f103.md)).

| Signal                 | Pin STM32WB55 |
| ---------------------- | ------------- |
| SERIAL_TX (T_UART2_TX) | PB11          |
| SERIAL_RX (T_UART2_RX) | PB10          |

## Programmer les broches

- En MicroPython : [Broches du connecteur edge](../../../software/micropython/explorer/broches/connecteur/index.md) (sortie et entrée numériques, entrée analogique, PWM).
- En Arduino : [Broches du connecteur edge](../../../software/arduino/explorer/broches/connecteur/index.md).
- En blocs : [Broches du connecteur edge](../../../software/blocs/explorer/broches/connecteur/index.md).

## Tableaux par groupe de broches

### Broches analogiques et GPIO

Ces broches peuvent être utilisées comme entrées analogiques ou GPIO numériques.

| Pin | Fonctions         | Signal        | Pin STM32WB55 | Croc |
| --- | ----------------- | ------------- | ------------- | ---- |
| P0  | Analog, GPIO      | ANALOG02_EDGE | PC4           | Oui  |
| P1  | Analog, GPIO      | ANALOG04_EDGE | PA5           | Oui  |
| P2  | Analog, GPIO      | ANALOG06_EDGE | PC5           | Oui  |
| P3  | Analog, GPIO      | ANALOG01_EDGE | PA2           | Non  |
| P4  | Analog, GPIO      | ANALOG03_EDGE | PA4           | Non  |
| P10 | Analog, GPIO, PWM | ANALOG05_EDGE | PA6           | Non  |

### Broches GPIO numériques

| Pin | Fonctions | Signal              | Pin STM32WB55 | Notes                 |
| --- | --------- | ------------------- | ------------- | --------------------- |
| P5  | GPIO      | GPIO1_EDGE_BOUTON_A | PA7           | Partagé avec bouton A |
| P6  | GPIO      | GPIO2_EDGE          | PC3           | -                     |
| P7  | GPIO, PWM | GPIO3_EDGE          | PA9           | Support PWM           |
| P8  | GPIO      | GPIO4_EDGE          | PA15          | -                     |
| P9  | GPIO      | GPIO5_EDGE          | PC2           | -                     |
| P11 | GPIO, PWM | GPIO6_EDGE_BOUTON_B | PA8           | Partagé avec bouton B |
| P12 | GPIO      | GPIO7_EDGE          | PC6           | -                     |
| P16 | GPIO      | GPIO8_EDGE          | PE4           | -                     |

### Broches SPI (SPI2)

| Pin | Fonctions | Signal         | Pin STM32WB55 |
| --- | --------- | -------------- | ------------- |
| P13 | GPIO, SPI | SPI2_SCK_EDGE  | PB13          |
| P14 | GPIO, SPI | SPI2_MISO_EDGE | PB14          |
| P15 | GPIO, SPI | SPI2_MOSI_EDGE | PB15          |

### Bus SPI externe (SPI2)

| Signal                        | Pin STM32WB55 |
| ----------------------------- | ------------- |
| SPI_EXT_SCK (SPI2_SCK_EDGE)   | PB13          |
| SPI_EXT_MISO (SPI2_MISO_EDGE) | PB14          |
| SPI_EXT_MOSI (SPI2_MOSI_EDGE) | PB15          |

### Broches I2C (I2C3)

| Pin | Fonctions | Signal        | Pin STM32WB55 |
| --- | --------- | ------------- | ------------- |
| P19 | GPIO, I2C | I2C3_SCL_EDGE | PC0           |
| P20 | GPIO, I2C | I2C3_SDA_EDGE | PC1           |

### Broches d'alimentation

| Pin       | Signal | Description       |
| --------- | ------ | ----------------- |
| P17 (3V3) | 3V3    | Alimentation 3.3V |
| P18 (3V3) | 3V3    | Alimentation 3.3V |
| P21 (GND) | GND    | Masse             |
| P22 (GND) | GND    | Masse             |

## Voir aussi

- [Brochage et connecteurs](../../../overview/pinout.md) : la vue d'ensemble des connecteurs, avec les conseils d'usage
- [Pin Mapping : Signaux](../../pin-mapping/signals.md) : la table complète des signaux de la carte
- [Boutons et buzzer](../buttons-audio.md) : les boutons A et B et le buzzer qui partagent des broches avec le connecteur
- [Tous les connecteurs](./index.md)
