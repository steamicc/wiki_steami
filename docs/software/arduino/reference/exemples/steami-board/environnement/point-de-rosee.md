---
title: 'Exemple DewPoint : point de rosée'
sidebar_position: 4
sidebar_label: 'Point de rosée'
description: "Exemple DewPoint de la bibliothèque STeaMi pour Arduino : afficher l'humidité et le point de rosée, avec le même croquis sur toutes les releases."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple DewPoint : point de rosée

Exemple **DewPoint** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire l'humidité et le point de rosée de l'air une fois par seconde, pour savoir à partir de quelle température la vapeur d'eau se déposerait.

## Ce qu'on observe

La console écrit `Humidity sensor: BME280` sur une V1c, puis chaque seconde l'humidité et le point de rosée, par exemple `45.2 %RH, dew point 10.8 C`.

[![Au repos : 45.2 %RH, dew point 10.8 C. En soufflant doucement sur le capteur : 71.8 %RH, dew point 18.2 C.](/img/diagrams/exemple-humidite.svg)](pathname:///img/diagrams/exemple-humidite.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/DewPoint/DewPoint.ino

```

<EssayerExemple id="STEAMI_BOARD/DewPoint" />

## Comment ça marche

Le **point de rosée** est la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air paraît humide. `dewPoint()` de `SteamiHumidity` le calcule en degrés Celsius, avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `SteamiTemperature`, calibration `tc` comprise.

`read()` et `dewPoint()` font chacun leur mesure. La boucle teste `isAvailable()` avant d'écrire : sans capteur, elle n'écrit rien ; une lecture manquée s'écrit `nan`.

Voir aussi [Le point de rosée](/docs/software/arduino/explorer/environnement/point-de-rosee).

## En MicroPython

Il n'existe pas d'exemple MicroPython du même nom : le point de rosée y est écrit par l'exemple [humidity.py](../../../../../micropython/reference/exemples/steami-board/environnement/humidite.md), avec `dew_point()` de la classe `Humidity`. La fonction est décrite dans [Le point de rosée](/docs/software/micropython/explorer/environnement/point-de-rosee).
