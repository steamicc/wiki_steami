---
title: Liaisons série (UART)
sidebar_position: 4
description: 'Les liaisons série de la carte STeaMi en MicroPython : connecteur Jacdac et console série.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore LPUART USART Jacdac jacdac -->

![Deux personnages se parlent avec un téléphone à ficelle ; des perles avancent une par une le long du fil](/img/software/explorer/broches-uart-banniere.webp)

<TOCInline toc={toc} />

## Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55, ouvert par `UART(1)`. Il n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac.

Pour les modules Jacdac (capteurs, boutons, anneau de LED), utiliser la bibliothèque `jacdac` : voir la section [Jacdac](../../parcours/jacdac/index.md). `UART(1)` ne sert qu'à tester la ligne elle-même. Ce programme envoie un texte sur la ligne et le relit, modules Jacdac débranchés (ils parlent sur la même ligne) :

```python file=.external/micropython-steami-sample/examples/communication/jacdac/main.py

```

**Dossier** : <LienSample id="communication/jacdac" />.

### Essayer

[![Sur la carte, la sortie TX (PB6) et l'entrée RX (PB7) sont reliées à la même ligne, celle du connecteur Jacdac : le texte STeaMi envoyé par TX revient par RX](/img/diagrams/broches-jacdac.svg)](pathname:///img/diagrams/broches-jacdac.svg)

1. Débrancher les modules Jacdac. Ne relier aucun fil au connecteur : l'une de ses broches porte du 5 V.
2. Lancer le programme : la console écrit `Relu : b'STeaMi'`, le texte que la carte vient d'envoyer.
3. Dans `uart.write(b'STeaMi')`, remplacer `STeaMi` par un autre mot court, sans accent, puis relancer : c'est ce mot qui revient.

## Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. Il porte le REPL : `print()`, Thonny, `mpremote` et le bouton **Essayer sur la carte** passent par lui. Ne pas le régler avec `UART(2, …)`, `UART("UART1", …)` ou `UART("LP1", …)` : le firmware ne le protège pas, et un autre réglage coupe la liaison avec l'ordinateur jusqu'au redémarrage de la carte. Pour écrire vers l'ordinateur, utiliser `print()`. L'analyseur logique de STeaMi Python montre ce texte [lettre par lettre](../../outils/steami-python/analyseur/serie.md).
