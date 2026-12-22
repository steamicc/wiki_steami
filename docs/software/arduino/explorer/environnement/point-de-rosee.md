---
title: Le point de rosée
sidebar_position: 2
description: 'La température à laquelle la buée apparaît.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets rosee -->

# Le point de rosée

Le point de rosée est la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air est humide.

Cet exemple de la bibliothèque écrit chaque seconde l'humidité et le point de rosée. Il se trouve dans **Fichier → Exemples → STeaMi → STEAMI_BOARD → DewPoint** dans l'Arduino IDE, et écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/DewPoint/DewPoint.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/environnement/point-de-rosee), qui le présente en détail.

`dewPoint()` de `SteamiHumidity` calcule le point de rosée en °C, avec la formule de Magnus, la même sur les trois releases, à partir d'une mesure de l'humidité et de la température que donne `SteamiTemperature`, avec sa calibration `tc` si la carte en a une (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)).

`dewPoint()` renvoie `NAN` quand l'humidité ou la température manque ; un capteur de température absent est signalé sous le nom `SteamiTemperature`.

Un second croquis, plus court, écrit dans le moniteur série le point de rosée en °C, toutes les 2 secondes :

```cpp file=.external/arduino-steami-sample/examples/environnement/rosee/rosee.ino

```

<EssayerExemple id="environnement/rosee" source="sample" />

À 25 °C et 24 % d'humidité, le moniteur écrit une valeur proche de 3 : l'air devrait descendre à 3 °C pour que de la buée se forme. La valeur s'écrit avec deux décimales.
