---
title: Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS
sidebar_position: 7
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets Würth -->

# Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Ces croquis lisent les capteurs directement avec leurs drivers, sans passer par `SteamiTemperature`, `SteamiHumidity` ni `SteamiPressure`. Ils écrivent les mesures chaque seconde dans le moniteur série.

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : WSEN-PADS (pression) et WSEN-HIDS (humidité). Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-wsen/driver-wsen.ino

```

<EssayerExemple id="environnement/driver-wsen" source="sample" />

Exemples à essayer sur la carte : [Exemples WSEN-PADS](/docs/software/arduino/reference/exemples/wsen-pads) et [Exemples WSEN-HIDS](/docs/software/arduino/reference/exemples/wsen-hids).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-bme280/driver-bme280.ino

```

<EssayerExemple id="environnement/driver-bme280" source="sample" />

Les exemples **STeaMi → BME280** estiment aussi l'altitude (**Altitude**), le point de rosée (**DewPointMonitor**) et le confort d'une pièce (**ComfortZone**).

Exemples à essayer sur la carte : [Exemples BME280](/docs/software/arduino/reference/exemples/bme280).

</Release>
</ReleaseTabs>

Ces programmes créent leur propre driver : ils lisent la mesure du capteur sans la calibration de la zone de configuration du DAPLink. Pour une température calibrée, utiliser `SteamiTemperature` (voir [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer)).
