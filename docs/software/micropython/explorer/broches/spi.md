---
title: Bus SPI
sidebar_position: 3
description: 'Les bus SPI interne (écran) et externe (broches P13 à P16) de la carte STeaMi en MicroPython.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore baudrate -->

<TOCInline toc={toc} />

## Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `steami.Screen` l'ouvre lui-même et choisit le pilote de la release. Ne pas créer `SPI(1)` dans un programme qui affiche : voir le pilote [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen).

## Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). Le firmware ne pilote pas la broche de sélection (CS) : le programme la gère avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce programme vérifie le bus sans module : relier P14 (MISO) à P15 (MOSI) par un fil, puis le lancer. Chaque octet envoyé revient alors sur MISO :

```python file=.external/micropython-steami-sample/examples/communication/spi2/main.py

```

**Dossier** : <LienSample id="communication/spi2" />.

Sans le fil, les octets reçus n'ont pas de sens. Pour un vrai module, régler `baudrate`, `polarity` et `phase` d'après sa fiche technique, et le relier à P13, P14, P15, P16, au 3V3 et à la masse.

Dans le simulateur de STeaMi Python, l'analyseur logique montre cet échange [bit par bit](../../outils/steami-python/analyseur/spi.md).
