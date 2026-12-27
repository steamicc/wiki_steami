---
title: 'Exemple Pressure : pression'
sidebar_position: 3
sidebar_label: 'Pression'
description: "Exemple Pressure de la bibliothèque STeaMi pour Arduino : afficher la pression de l'air et l'altitude qu'on en déduit, avec le même croquis sur toutes les releases."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Pressure : pression

Exemple **Pressure** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire la pression de l'air et l'altitude estimée une fois par seconde, avec le même croquis quel que soit le capteur de la carte.

## Ce qu'on observe

La console écrit `Pressure sensor: BME280` sur une V1c, puis chaque seconde la pression et l'altitude qu'on en déduit, par exemple `1008.4 hPa, 41 m`.

[![En bas : 1008.4 hPa, 41 m. Un étage plus haut : 1008.0 hPa, 44 m. La pression baisse et l'altitude calculée augmente.](/img/diagrams/exemple-pression.svg)](pathname:///img/diagrams/exemple-pression.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pressure/Pressure.ino

```

<EssayerExemple id="STEAMI_BOARD/Pressure" />

## Comment ça marche

`SteamiPressure` utilise le BME280 sur une V1c et le WSEN-PADS sur une V1a ou une V1b. `read()` donne la pression de l'air en hectopascals. `altitude()` refait une mesure et la convertit en mètres, avec la même formule sur toutes les releases : `44330 × (1 − (P / 1013,25)^0,1903)`, où 1013,25 hPa est la pression standard au niveau de la mer.

Cette altitude n'est qu'une estimation : la pression au niveau de la mer change avec la météo, de plusieurs hectopascals d'un jour à l'autre, et près du niveau de la mer 1 hPa correspond à environ 8 m. L'altitude affichée peut donc être fausse de plusieurs dizaines de mètres et varier dans la journée sans que la carte bouge. `altitude(1020.0)`, avec la pression du jour ramenée au niveau de la mer, donne une meilleure estimation (voir [Pression, humidité et température](../../../../explorer/environnement/index.md)).

## En MicroPython

Le même exemple s'appelle [pressure.py](../../../../../micropython/reference/exemples/steami-board/environnement/pression.md) dans la couche `steami` de MicroPython : `Pressure` à la place de `SteamiPressure`, les mêmes lignes dans la console.
