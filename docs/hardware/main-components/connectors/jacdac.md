---
sidebar_position: 3
title: 'Jacdac'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Connecteur Jacdac

Interface série pour la connexion de modules Jacdac.

## Sur la carte

<ReleaseTabs>
<Release releases="v1c">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/connecteurs-j5-j6-v1c.webp" alt="Gros plan de la face avant de la STeaMi V1c : les connecteurs Jacdac (J5 et J6) sont entourés. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="912" height="450" style={{width: '100%', maxWidth: '912px', height: 'auto'}} />
<figcaption>Face avant : les connecteurs Jacdac (J5 et J6) sont entourés. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
<Release releases="v1b">

<figure style={{margin: '0 0 1rem'}}>
<img src="/img/hardware/sur-la-carte/connecteurs-j5-j6-v1b.webp" alt="Gros plan de la face avant de la STeaMi V1b : les connecteurs Jacdac (J5 et J6) sont entourés. À côté, la face avant entière, réduite, avec le cadre du gros plan." loading="lazy" width="913" height="450" style={{width: '100%', maxWidth: '913px', height: 'auto'}} />
<figcaption>Face avant : les connecteurs Jacdac (J5 et J6) sont entourés. À droite, la face entière et le cadre du gros plan.</figcaption>
</figure>

</Release>
</ReleaseTabs>

## Caractéristiques

| Caractéristique | Détail                              |
| --------------- | ----------------------------------- |
| Data            | JACDAC_DATA (UART2_TX/RX) → PB6/PB7 |
| Périphérique    | USART1 du STM32WB55                 |
| Alimentation    | JACDAC_P : 5V                       |

`UART2_TX` et `UART2_RX` sont les noms des nets du schéma. Le périphérique du STM32WB55 relié à PB6 (TX) et PB7 (RX) est l'USART1. Le firmware MicroPython et la variante Arduino nomment ces broches `JACDAC_DATA_TX` et `JACDAC_DATA_RX`.

## Brochage

| Broche           | Signal    | Pin STM32WB55 | Test Point |
| ---------------- | --------- | ------------- | ---------- |
| JACDAC_DATA (TX) | UART2_TX  | PB6           | TP73       |
| JACDAC_DATA (RX) | UART2_RX  | PB7           | TP74       |
| JACDAC_P         | 5V_JD_PWR | -             | -          |
| JACDAC_D         | GND       | -             | -          |

## Voir aussi

- [Modules Jacdac](../../modules-jacdac/index.md) : les modules pris en charge et ceux en projet
- [Où se procurer les modules](../../ou-se-procurer.md#modules-jacdac)
- [Voir ses modules Jacdac sur l'écran](/docs/software/blocs/parcours/jacdac) : un programme tout prêt à copier sur la carte
- [Tous les connecteurs](./index.md)
- [Jacdac en détail](../../../design/jacdac/index.md) : fonctionnement de la ligne, alimentation des modules et mesures (page technique)
- [Jacdac en MicroPython](/docs/software/micropython/parcours/jacdac) : la bibliothèque `jacdac` et les modules du kit KittenBot
