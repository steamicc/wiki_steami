---
sidebar_position: 4
title: 'Pads crocodile'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Pads crocodile

Pads accessibles avec des pinces crocodile autour de la carte, permettant des connexions rapides sans soudure.

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/crocodile-pads-v1c.webp" alt="Gros plan de la face avant de la STeaMi V1c : les pads crocodile sont entourés. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : les pads crocodile sont entourés. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/crocodile-pads-v1b.webp" alt="Gros plan de la face avant de la STeaMi V1b : les pads crocodile sont entourés. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : les pads crocodile sont entourés. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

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
