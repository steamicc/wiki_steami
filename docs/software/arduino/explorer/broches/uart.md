---
title: Liaisons série (UART)
sidebar_position: 4
description: 'Les liaisons série de la carte STeaMi en Arduino : connecteur Jacdac et console série.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore LPUART USART Jacdac jacdac Uart -->

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Broches et bus](/docs/software/arduino/explorer/broches).

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55. Le cœur STM32 ne crée pas d'objet pour lui : le croquis le déclare avec la classe `Uart`, sur les broches `JACDAC_DATA_RX` et `JACDAC_DATA_TX`. Le connecteur n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac. Le cœur STM32 n'a pas de pilote pour le protocole Jacdac lui-même : pour programmer des modules, voir [Modules Jacdac](../../parcours/jacdac/index.md), avec la bibliothèque STeaMi.

Ce croquis envoie un texte sur la ligne et le relit, sans rien brancher :

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac/jacdac.ino

```

<EssayerExemple id="communication/jacdac" source="sample" />

Sur une V1c, sans rien brancher, le moniteur affiche `Relu : STeaMi` toutes les 2 secondes : TX et RX sont bien reliés sur la carte. `flush()` attend que le dernier octet soit parti ; les 20 ms suivantes laissent le temps aux octets reçus d'arriver.

## Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. C'est l'objet `Serial` : `Serial.print()`, le moniteur série de l'Arduino IDE et la console de la page **Téléverser** passent par lui. Tous les croquis STeaMi l'ouvrent à 115200 bauds, avec `Serial.begin(115200)` : le moniteur série doit être réglé sur la même vitesse. Ne pas créer un second objet sur ses broches `SERIAL_RX` et `SERIAL_TX`.

Ce croquis écrit « Bonjour ! » dans le moniteur série, puis envoie chaque seconde la température sous la forme `@Graph:Température:25.15|`. Le site Vittascience reconnaît ce format et trace la valeur en courbe, avec le bouton **Graphique** à droite de sa console (voir [Utiliser Vittascience](/docs/software/blocs/outils/console#le-graphique)). Dans le moniteur série de l'Arduino IDE, les lignes s'affichent telles quelles :

```cpp file=.external/arduino-steami-sample/examples/communication/console/console.ino

```

<EssayerExemple id="communication/console" source="sample" />

Le moniteur série écrit :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

La température a deux décimales dans la ligne envoyée par le croquis.
