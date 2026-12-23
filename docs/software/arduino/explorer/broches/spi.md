---
title: Bus SPI
sidebar_position: 3
description: 'Les bus SPI interne (écran) et externe (broches P13 à P16) de la carte STeaMi en Arduino.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Broches et bus](/docs/software/arduino/explorer/broches).

<TOCInline toc={toc} />

## Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `SteamiScreen` et `SteamiDisplay` ouvrent eux-mêmes ce bus, sur les broches `SPI_INT_*`, et choisissent le pilote de la release. Ne pas créer de `SPIClass` sur ces broches dans un croquis qui affiche : voir [Écran](/docs/software/arduino/explorer/ecran).

## Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). En Arduino, c'est l'objet `SPI`. Le croquis gère la broche de sélection (CS) avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce croquis vérifie le bus sans module : relier P14 (MISO) à P15 (MOSI) par un fil, puis le lancer. Chaque octet envoyé revient alors sur MISO :

```cpp file=.external/arduino-steami-sample/examples/communication/spi2/spi2.ino

```

<EssayerExemple id="communication/spi2" source="sample" />

Sans le fil, l’entrée MISO peut recevoir des données parasites. Le retour du texte en boucle reste à vérifier sur la carte. Pour un vrai module, régler la vitesse, l'ordre des bits et le mode de `SPISettings` d'après sa fiche technique, et le relier à P13, P14, P15, P16, au 3V3 et à la masse.
