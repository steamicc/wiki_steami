---
title: Pression, humidité et température
sidebar_label: Température, humidité, pression
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Pression, humidité et température

Les croquis de cette page, sauf l'exemple **DewPoint**, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} />

## Mesurer la température, l’humidité et la pression

```cpp file=.external/arduino-steami-sample/examples/environnement/meteo/meteo.ino

```

<EssayerExemple id="environnement/meteo" source="sample" />

`SteamiTemperature` donne la température en °C, `SteamiHumidity` l'humidité relative en % et `SteamiPressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (sinon du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS. `chip()` indique le composant utilisé, par exemple `"BME280"`. Si le capteur ne répond pas, les lectures renvoient `NAN` (affiché `nan`).

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée au démarrage (voir [Calibrations](./avance/carte.md#calibrations)). `temperature.setOffset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.

## Le point de rosée

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → DewPoint** dans l'Arduino IDE, écrit ses messages en anglais :

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/DewPoint/DewPoint.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](../reference/exemples/steami-board/environnement/point-de-rosee.md), qui le présente en détail.

Le point de rosée est la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air est humide. `dewPoint()` de `SteamiHumidity` le calcule en °C, avec la formule de Magnus, la même sur les trois releases, à partir d'une mesure de l'humidité et de la température de `SteamiTemperature`, calibration `tc` comprise.

`dewPoint()` renvoie `NAN` quand l'humidité ou la température manque ; un capteur de température absent est signalé sous le nom `SteamiTemperature`.

Ce croquis écrit dans le moniteur série le point de rosée en °C, toutes les 2 secondes :

```cpp file=.external/arduino-steami-sample/examples/environnement/rosee/rosee.ino

```

<EssayerExemple id="environnement/rosee" source="sample" />

À 25 °C et 24 % d'humidité, le moniteur écrit une valeur proche de 3 : l'air devrait descendre à 3 °C pour que de la buée se forme. La valeur s'écrit avec deux décimales.

## Avec les drivers WSEN-PADS, WSEN-HIDS et BME280

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : WSEN-PADS (pression) et WSEN-HIDS (humidité). Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-wsen/driver-wsen.ino

```

<EssayerExemple id="environnement/driver-wsen" source="sample" />

Exemples à essayer sur la carte : [Exemples WSEN-PADS](../reference/exemples/wsen-pads.md) et [Exemples WSEN-HIDS](../reference/exemples/wsen-hids.md).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-bme280/driver-bme280.ino

```

<EssayerExemple id="environnement/driver-bme280" source="sample" />

Les exemples **STeaMi → BME280** estiment aussi l'altitude (**Altitude**), le point de rosée (**DewPointMonitor**) et le confort d'une pièce (**ComfortZone**).

Exemples à essayer sur la carte : [Exemples BME280](../reference/exemples/bme280.md).

</Release>
</ReleaseTabs>

Ces programmes créent leur propre driver : ils lisent la mesure du capteur sans la calibration de la zone de configuration du DAPLink. Pour une température calibrée, utiliser `SteamiTemperature` (voir plus haut).

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/environnement.md) et [en blocs](../../blocs/explorer/environnement.md).
