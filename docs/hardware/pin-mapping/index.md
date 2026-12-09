---
sidebar_position: 2
title: Brochage détaillé
---

# Brochage détaillé

Cette section donne les correspondances entre les broches de la carte STeaMi et leurs fonctions. Pour repérer les connecteurs sur la carte, voir [Brochage et connecteurs](../../overview/pinout.md).

## Sommaire

- [Broches Edge Connector (P0-P20)](./edge-connector.md) - GPIO, analogiques, SPI, I2C
- [Boutons](./buttons.md) - Boutons directionnels, A/B, Menu
- [LEDs](./leds.md) - LEDs utilisateur et système
- [Capteurs et bus internes](./internal-bus.md) - I2C, SPI, signaux internes
- [Connecteurs externes](./external-connectors.md) - STEMMA, Jacdac, JTAG
- [Alimentation](./power-pins.md) - 3V3, GND, pads crocodile
- [Signaux](./signals.md) - Table complète des signaux
- [Points de test](./test-points.md) - Points de test sur le PCB

## Vue d'ensemble rapide

La carte STeaMi expose ses broches via plusieurs interfaces :

| Interface                  | Broches                           | Bus                      |
| -------------------------- | --------------------------------- | ------------------------ |
| Edge Connector (micro:bit) | P0-P20, 3V3, GND                  | GPIO, Analog, SPI2, I2C3 |
| Pads crocodile             | P0-P2, P24-P25, P28-P29, 3V3, GND | GPIO, Analog             |
| STEMMA/Qwiic (x2)          | SDA, SCL, 3V3, GND                | I2C3                     |
| Jacdac                     | DATA, PWR, GND                    | USART1 (net UART2)       |
| JTAG                       | SWDIO, SWCLK, NRST, VREF, GND     | SWD                      |

## Microcontrôleurs

La carte utilise deux microcontrôleurs :

- **STM32WB55RG** : microcontrôleur applicatif (broches PA*, PB*, PC*, PD*, PE*, PH*)
- **STM32F103CBT6** : microcontrôleur interface (broches PA*, PB*) - gère USB, DAPLink, flash
