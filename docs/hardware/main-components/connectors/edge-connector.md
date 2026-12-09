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

## Bus SPI externe

| Signal               | Pin STM32WB55 |
| -------------------- | ------------- |
| SPI2_SCK_EDGE (P13)  | PB13          |
| SPI2_MISO_EDGE (P14) | PB14          |
| SPI2_MOSI_EDGE (P15) | PB15          |

## Schéma détaillé

Le schéma suivant ajoute le signal du schéma électrique et la broche du STM32WB55 de chaque contact. Les mêmes informations sont dans les tableaux de [Pin Mapping : Edge connector](../../pin-mapping/edge-connector.md).

<FigureBrochage
  clair="/img/diagrams/edge-connector.svg"
  alt="Connecteur edge de la STeaMi V1c : les 25 contacts de gauche à droite avec la broche du STM32WB55, les fonctions et le signal du schéma électrique de chacun. Entrées analogiques sur P0 à P4 et P10, SPI2 sur P13 à P15, I2C3 sur P19 et P20, boutons A et B sur P5 et P11, anneaux pour pince crocodile sur P0, P1, P2, 3V3 et GND."
  resume="Contacts, broches du STM32WB55, fonctions et signaux."
  largeurMax={720}
/>

## Selon la release

Le brochage est le même sur la V1a, la V1b et la V1c. Les cartes V1b de série (circuit imprimé B2) et les V1c ont un connecteur de bord à doigts dorés (voir [Révisions de la carte](../../revisions.md)).

## La console série ne sort pas sur le connecteur

La liaison série de la carte (`SERIAL_TX` et `SERIAL_RX`) ne sort pas sur le connecteur edge : elle relie le STM32WB55 au STM32F103 (DAPLink). Le net `T_UART2` du schéma correspond au périphérique LPUART1 du STM32WB55, qui porte la console série (REPL MicroPython, `Serial` en Arduino), et à l'USART2 du STM32F103 (voir [STM32F103](../stm32f103.md)).

| Signal                 | Pin STM32WB55 |
| ---------------------- | ------------- |
| SERIAL_TX (T_UART2_TX) | PB11          |
| SERIAL_RX (T_UART2_RX) | PB10          |

## Programmer les broches

- En MicroPython : [Broches du connecteur edge](../../../software/micropython/io/broches.md) (sortie et entrée numériques, entrée analogique, PWM).
- En Arduino : [Broches du connecteur edge](../../../software/arduino/io/broches.md).
- En blocs : [Broches du connecteur edge](../../../software/blocs/io/broches.md).

## Voir aussi

- [Brochage et connecteurs](../../../overview/pinout.md) : la vue d'ensemble des connecteurs, avec les conseils d'usage
- [Pin Mapping : Edge connector](../../pin-mapping/edge-connector.md) : les tableaux par groupe de broches
- [Boutons et buzzer](../buttons-audio.md) : les boutons A et B et le buzzer qui partagent des broches avec le connecteur
- [Tous les connecteurs](./index.md)
