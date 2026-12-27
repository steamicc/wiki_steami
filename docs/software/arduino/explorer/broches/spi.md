---
title: Bus SPI
sidebar_position: 3
description: 'Les bus SPI interne (écran) et externe (broches P13 à P16) de la carte STeaMi en Arduino.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

![Deux personnages échangent des billes au rythme d'un tambour battu par un troisième](/img/software/explorer/broches-spi-banniere.webp)

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Broches et bus](/docs/software/arduino/explorer/broches).

<TOCInline toc={toc} />

## Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `SteamiScreen` et `SteamiDisplay` ouvrent eux-mêmes ce bus, sur les broches `SPI_INT_*`, et choisissent le pilote de la release. Ne pas créer de `SPIClass` sur ces broches dans un croquis qui affiche : voir [Écran](/docs/software/arduino/explorer/ecran).

## Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). En Arduino, c'est l'objet `SPI`. Le croquis gère la broche de sélection (CS) avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce croquis vérifie le bus sans module : un fil entre P14 (MISO) et P15 (MOSI) suffit. Chaque octet envoyé revient alors sur MISO :

```cpp file=.external/arduino-steami-sample/examples/communication/spi2/spi2.ino

```

<EssayerExemple id="communication/spi2" source="sample" />

### Essayer

[![Avec un fil entre P14 (MISO) et P15 (MOSI), la carte envoie STeaMi et reçoit STeaMi ; sans le fil, elle reçoit n'importe quoi](/img/diagrams/broches-spi.svg)](pathname:///img/diagrams/broches-spi.svg)

1. Carte débranchée (câble USB, et batterie si elle est branchée), avec un adaptateur pour connecteur edge, relier P14 à P15 par un fil. Compter les broches avant de brancher la carte : juste après P16 vient un contact 3V3.
2. Lancer le croquis : toutes les 2 secondes, le moniteur série écrit `Envoyé : STeaMi`, puis `Reçu   : STeaMi` (retour du texte à vérifier sur la carte).
3. Débrancher la carte, retirer le fil, puis rebrancher : la ligne `Envoyé` ne change pas, mais la ligne `Reçu` n'a plus de sens. Un octet qui n'est pas une lettre s'affiche `.`.

### Brancher un vrai module

Régler la vitesse, l'ordre des bits et le mode de `SPISettings` d'après la fiche technique du module, et le relier à P13, P14, P15, P16, au 3V3 et à la masse. Aucun signal du module ne doit dépasser 3,3 V.
