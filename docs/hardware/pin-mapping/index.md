---
sidebar_position: 2
title: Brochage détaillé
---

import DiagrammeCliquable from '@site/src/components/DiagrammeCliquable';

# Brochage détaillé

Cette section réunit les références qui couvrent la carte STeaMi dans son ensemble. Le brochage de chaque composant ou connecteur est sur la page de ce composant, dans les [composants principaux](../main-components/index.md). Pour repérer les connecteurs sur la carte, voir [Brochage et connecteurs](../../overview/pinout.md).

<DiagrammeCliquable consigne="Cliquer sur une étiquette pour ouvrir sa page." src="/img/diagrams/carte-v1c-face-avant.svg" width={1000} height={780} alt="Face avant de la STeaMi V1c annotée : port USB-C, pastilles crocodile, Jacdac J5 et J6, écran rond, capteurs BME280, VL53L1X et micro IMP34DT05, LED RGB, boutons A, B, MENU, pavé directionnel, port SWD J8 et connecteur de bord micro:bit (0, 1, 2, 3V, GND)." />

## Références transverses

- [Signaux](./signals.md) : table complète des signaux de la carte
- [Points de test](./test-points.md) : points de test sur le PCB
- [Capteurs et bus internes](./internal-bus.md) : I2C1, SPI1, interruptions, adresses I2C

## Microcontrôleurs

La carte utilise deux microcontrôleurs :

- **STM32WB55RG** : microcontrôleur applicatif (broches PA*, PB*, PC*, PD*, PE*, PH*)
- **STM32F103CBT6** : microcontrôleur interface (broches PA*, PB*) - gère USB, DAPLink, flash

## Où trouver le brochage de chaque composant

| Composant ou connecteur         | Page                                                                                                             |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Connecteur edge (P0-P20)        | [Edge connector](../main-components/connectors/edge-connector.md)                                                |
| Pads crocodile (P24-P29)        | [Pads crocodile](../main-components/connectors/crocodile-pads.md)                                                |
| STEMMA/Qwiic et bus I2C externe | [STEMMA/Qwiic](../main-components/connectors/stemma-qwiic.md)                                                    |
| Jacdac                          | [Jacdac](../main-components/connectors/jacdac.md)                                                                |
| JTAG / SWD                      | [Port SWD](../main-components/connectors/swd.md)                                                                 |
| Bus SPI externe                 | [Edge connector](../main-components/connectors/edge-connector.md)                                                |
| Boutons                         | [Boutons et buzzer](../main-components/buttons-audio.md)                                                         |
| Expandeur GPIO MCP23009         | [Boutons et buzzer](../main-components/buttons-audio.md)                                                         |
| Buzzer                          | [Boutons et buzzer](../main-components/buttons-audio.md)                                                         |
| LEDs                            | [LEDs](../main-components/leds.md)                                                                               |
| Microphone                      | [IMP34DT05](../main-components/sensors/imp34dt05.md)                                                             |
| Écran et connecteur J7          | [Écran](../main-components/display.md)                                                                           |
| Capteurs internes               | [Capteurs internes](../main-components/sensors/index.md)                                                         |
| USB, batterie, rails 3V3 et GND | [Alimentation](../main-components/power/index.md)                                                                |
| Console série                   | [Edge connector](../main-components/connectors/edge-connector.md#la-console-série-ne-sort-pas-sur-le-connecteur) |
| STM32WB55                       | [STM32WB55](../main-components/stm32wb55.md)                                                                     |
| STM32F103                       | [STM32F103](../main-components/stm32f103.md)                                                                     |
