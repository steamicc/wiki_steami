---
title: Mesurer la température, l'humidité et la pression
sidebar_position: 1
description: "Les trois mesures et l'altitude, dans le même programme."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer la température, l'humidité et la pression

Ce croquis écrit dans le moniteur série, chaque seconde, la température, l'humidité, la pression et l'altitude sur une ligne.

```cpp file=.external/arduino-steami-sample/examples/environnement/meteo/meteo.ino

```

<EssayerExemple id="environnement/meteo" source="sample" />

`SteamiTemperature` donne la température en °C, `SteamiHumidity` l'humidité relative en % et `SteamiPressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (sinon du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS. `chip()` indique le composant utilisé, par exemple `"BME280"`. Si le capteur ne répond pas, les lectures renvoient `NAN` (affiché `nan`).

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée au démarrage (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)). `temperature.setOffset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.
