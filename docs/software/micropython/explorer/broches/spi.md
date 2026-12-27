---
title: Bus SPI
sidebar_position: 3
description: 'Les bus SPI interne (écran) et externe (broches P13 à P16) de la carte STeaMi en MicroPython.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore baudrate -->

![Deux personnages échangent des billes au rythme d'un tambour battu par un troisième](/img/software/explorer/broches-spi-banniere.webp)

<TOCInline toc={toc} />

## Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `steami.Screen` l'ouvre lui-même et choisit le pilote de la release. Ne pas créer `SPI(1)` dans un programme qui affiche : voir le pilote [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen).

## Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). Le firmware ne pilote pas la broche de sélection (CS) : le programme la gère avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce programme vérifie le bus sans module : un fil entre P14 (MISO) et P15 (MOSI) suffit. Chaque octet envoyé revient alors sur MISO :

```python file=.external/micropython-steami-sample/examples/communication/spi2/main.py

```

**Dossier** : <LienSample id="communication/spi2" />.

### Essayer

[![Avec un fil entre P14 (MISO) et P15 (MOSI), la carte envoie STeaMi et reçoit STeaMi ; sans le fil, elle reçoit n'importe quoi](/img/diagrams/broches-spi.svg)](pathname:///img/diagrams/broches-spi.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), avec un adaptateur pour connecteur edge, relier P14 à P15 par un fil. Compter les broches avant de brancher la carte : juste après P16 vient un contact 3V3.
2. Lancer le programme : la console écrit deux fois le même texte, `Envoyé : b'STeaMi'` puis `Reçu   : b'STeaMi'`.
3. Débrancher la carte, retirer le fil, puis relancer : la ligne `Envoyé` ne change pas, mais les octets de la ligne `Reçu` n'ont plus de sens, par exemple des `\x00`.

### Brancher un vrai module

Régler `baudrate`, `polarity` et `phase` d'après la fiche technique du module, et le relier à P13, P14, P15, P16, au 3V3 et à la masse. Aucun signal du module ne doit dépasser 3,3 V.

L'analyseur logique de STeaMi Python montre cet échange [bit par bit](../../outils/steami-python/analyseur/spi.md).
