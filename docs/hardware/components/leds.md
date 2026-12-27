---
sidebar_position: 7
title: 'LEDs'
---

import OctopartButton from '@site/src/components/OctopartButton';

# LEDs

:::info Release
Les repères du tableau sont ceux de la nomenclature de l'indice B1 (V1b). Ceux de la V1c sont différents (voir [plus bas](#utilisation)).
:::

| Composant                                   | Description                | Fabricant                                                         | Référence                                                         | Couleur    | Qté | Repères    | Datasheet |
| ------------------------------------------- | -------------------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------- | ---------- | --- | ---------- | --------- |
| 150060RS75000                               | LED CMS 0603               | [Wurth](https://www.we-online.com/en/components/products/WL-SMCW) | 150060RS75000 <br/><OctopartButton q="150060RS75000" />           | Rouge      | 1   | LED2       |           |
| 150060BS75000                               | LED CMS 0603               | [Wurth](https://www.we-online.com/en/components/products/WL-SMCW) | 150060BS75000 <br/><OctopartButton q="150060BS75000" />           | Bleu       | 2   | LED3, LED6 |           |
| 150060VS75000                               | LED CMS 0603               | [Wurth](https://www.we-online.com/en/components/products/WL-SMCW) | 150060VS75000 <br/><OctopartButton q="150060VS75000" />           | Vert       | 1   | LED4       |           |
| APHBM2012LSURKZGKC                          | LED bicolore 2x1.25 mm SMD | [Kingbright](https://www.kingbrightusa.com/)                      | APHBM2012LSURKZGKC <br/><OctopartButton q="APHBM2012LSURKZGKC" /> | Rouge/Vert | 1   | LED5       |           |
| [150505M173300](../main-components/leds.md) | LED RGB SMD 5050           | [Wurth](https://www.we-online.com/en/components/products/WL-SMCW) | 150505M173300 <br/><OctopartButton q="150505M173300" />           | RGB        | 1   | LED7       |           |

## Utilisation

<img src="/img/diagrams/leds-carte.svg" alt="Face avant de la V1c et ses six LED. Au-dessus de l'écran, de gauche à droite : 1, LED_CHG, rouge, allumée pendant la charge ; 2, LED_STATUS, rouge au repos, éclairs verts pendant l'activité USB ; 3, LED_BLE, bleue, commandée par le programme (PH3). Sous l'écran, au centre : 4, LED_RBG, commandée par le programme (PC12 rouge, PC11 verte, PC10 bleue). À droite, au-dessus du bouton A : 5, LED_DAP, bleue, allumée pendant qu'un programme écrit ou efface le fichier du disque USB ; 6, LED_COM, verte, que le firmware DAPLink n'allume pas." loading="lazy" width="600" height="1002" style={{width: '100%', maxWidth: '600px', height: 'auto'}} />

Les repères des LEDs changent selon la release (LED2 à LED7 sur la V1a et la V1b, LED_CHG, LED_DAP, LED_COM, LED_STATUS, LED_BLE et LED_RBG sur la V1c), mais les composants sont les mêmes (voir [Révisions](../revisions.md#leds)).

Une LED verte supplémentaire, LED1 (150060VS75000, avec R1 de 470 Ω), figure au schéma près du chargeur BQ24075 sur les trois releases. Elle est listée dans les nomenclatures des indices A et C, mais pas dans celle de l'indice B1 reprise ici. Elle n'a été montée que sur les premiers prototypes de l'indice A : toujours allumée, elle était gênante.

- **150060RS75000** (Rouge) : LED de charge batterie (LED_CHG)
- **150060BS75000** (Bleu x2) : LED DAPLink + LED Bluetooth
- **150060VS75000** (Vert) : LED communication flash
- **APHBM2012LSURKZGKC** (Rouge/Vert) : LED statut DAPLink
- **[150505M173300](../main-components/leds.md)** (RGB) : LED utilisateur programmable
