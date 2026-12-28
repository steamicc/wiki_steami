---
title: Liaisons série (UART)
sidebar_position: 4
description: 'Les liaisons série de la carte STeaMi en Arduino : connecteur Jacdac et console série.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore LPUART USART Jacdac jacdac Uart -->

![Deux personnages se parlent avec un téléphone à ficelle ; des perles avancent une par une le long du fil](/img/software/explorer/broches-uart-banniere.webp)

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Broches et bus](/docs/software/arduino/explorer/broches).

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55. Le cœur STM32 ne crée pas d'objet pour lui : le croquis le déclare avec la classe `Uart`, sur les broches `JACDAC_DATA_RX` et `JACDAC_DATA_TX`. Le connecteur n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac. Le cœur STM32 n'a pas de pilote pour le protocole Jacdac lui-même : pour programmer des modules, voir [Modules Jacdac](../../parcours/jacdac/index.md), avec la bibliothèque STeaMi.

Ce croquis envoie un texte sur la ligne et le relit, sans rien brancher :

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac/jacdac.ino

```

<EssayerExemple id="communication/jacdac" source="sample" />

### Essayer

[![Sur la carte, la sortie TX (PB6) et l'entrée RX (PB7) sont reliées à la même ligne, celle du connecteur Jacdac : le texte STeaMi envoyé par TX revient par RX](/img/diagrams/broches-jacdac.svg)](pathname:///img/diagrams/broches-jacdac.svg)

1. Débrancher les modules Jacdac : ils parlent sur la même ligne. Ne relier aucun fil au connecteur : l'une de ses broches porte du 5 V.
2. Lancer le croquis : sur une V1c, le moniteur série écrit `Relu : STeaMi` toutes les 2 secondes. TX et RX sont bien reliés sur la carte.
3. Dans `jacdac.print("STeaMi")`, remplacer `STeaMi` par un autre mot court, sans accent, puis téléverser de nouveau : c'est ce mot qui revient.

### Comment ça marche

`flush()` attend que le dernier octet soit parti ; les 20 ms suivantes laissent le temps aux octets reçus d'arriver.

## Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. C'est l'objet `Serial` : `Serial.print()`, le moniteur série de l'Arduino IDE et la console de la page **Téléverser** passent par lui. Tous les croquis STeaMi l'ouvrent à 115200 bauds, avec `Serial.begin(115200)` : le moniteur série doit être réglé sur la même vitesse. Ne pas créer un second objet sur ses broches `SERIAL_RX` et `SERIAL_TX`.

Ce croquis écrit « Bonjour ! » dans le moniteur série, puis envoie chaque seconde la température sous la forme `@Graph:Température:25.15|`. Le site Vittascience reconnaît ce format et trace la valeur en courbe, avec le bouton **Graphique** à droite de sa console (voir [Utiliser Vittascience](/docs/software/blocs/outils/vittascience/console#le-graphique)). Dans le moniteur série de l'Arduino IDE, les lignes s'affichent telles quelles :

```cpp file=.external/arduino-steami-sample/examples/communication/console/console.ino

```

<EssayerExemple id="communication/console" source="sample" />

### Essayer la console

[![La carte envoie « Bonjour ! », puis chaque seconde une ligne comme @Graph:Température:25.15| ; le bouton Graphique du site Vittascience ajoute un point à la courbe à chaque ligne](/img/diagrams/broches-console.svg)](pathname:///img/diagrams/broches-console.svg)

1. Lancer le croquis, moniteur série à 115200 bauds : `Bonjour !` s'écrit, puis une ligne `@Graph` chaque seconde environ, avec la température à deux décimales.
2. Poser la main sur la carte : la température monte peu à peu.
3. Dans la console du site Vittascience, cliquer sur **Graphique** : la température se trace en courbe.
