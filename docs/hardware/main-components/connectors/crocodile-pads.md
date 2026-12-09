---
sidebar_position: 4
title: 'Pads crocodile'
---

# Pads crocodile

Pads accessibles avec des pinces crocodile autour de la carte, permettant des connexions rapides sans soudure.

## Attribution des pads

| Pad                | Fonction                    |
| ------------------ | --------------------------- |
| P0, P1, P2         | Entrées analogiques         |
| P24, P25, P28, P29 | GPIO via expandeur MCP23009 |
| 3V3                | Alimentation 3.3V           |
| GND                | Masse                       |

## Pads crocodile (GPIO Expander)

Ces broches sont accessibles via des pads compatibles pinces crocodile et sont connectées au MCP23009 (expandeur GPIO I2C).

| Pin            | Signal | Broche MCP23009 |
| -------------- | ------ | --------------- |
| P24            | GPIO3  | GP2             |
| P25            | GPIO4  | GP3             |
| P28            | GPIO1  | GP0             |
| P29            | GPIO2  | GP1             |
| 3V3 (P23, P30) | 3V3    | -               |
| GND (P26, P27) | GND    | -               |

## Voir aussi

- [Boutons et buzzer](../buttons-audio.md) : l'expandeur GPIO MCP23009 gère P24-P29
- [Tous les connecteurs](./index.md)
