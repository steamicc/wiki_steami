---
title: "Point de rosée"
sidebar_position: 4
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Point de rosée

<!-- ORIGINE steami-board.md#dewpoint : DewPoint -->
**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis chaque seconde l'humidité et le point de rosée, par exemple `45.2 %RH, dew point 10.8 C`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/DewPoint/DewPoint.ino

```

**Comment ça marche** : le **point de rosée** est la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air paraît humide. `dewPoint()` de `SteamiHumidity` le calcule en degrés Celsius, avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `SteamiTemperature`, calibration `tc` comprise.

`read()` et `dewPoint()` font chacun leur mesure. La boucle teste `isAvailable()` avant d'écrire : sans capteur, elle n'écrit rien ; une lecture manquée s'écrit `nan`. Voir aussi [Le point de rosée](../../../capteurs/environnement.md#le-point-de-rosée).

<EssayerExemple id="STEAMI_BOARD/DewPoint" />
