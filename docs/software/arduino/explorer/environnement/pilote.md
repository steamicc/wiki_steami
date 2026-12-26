---
title: Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS
sidebar_position: 7
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets Würth -->

# Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Ces croquis lisent les capteurs directement avec leurs pilotes, sans passer par `SteamiTemperature`, `SteamiHumidity` ni `SteamiPressure`. Ils écrivent les mesures chaque seconde dans le moniteur série.

<ReleaseTabs>
<Release releases="v1a v1b">

Deux capteurs Würth : WSEN-PADS (pression) et WSEN-HIDS (humidité). Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-wsen/driver-wsen.ino

```

<EssayerExemple id="environnement/driver-wsen" source="sample" />

Exemples à essayer sur la carte : [Exemples WSEN-PADS](/docs/software/arduino/reference/exemples/wsen-pads) et [Exemples WSEN-HIDS](/docs/software/arduino/reference/exemples/wsen-hids).

</Release>
<Release releases="v1c">

Un seul capteur, le BME280, à l'adresse `0x76`. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/environnement/driver-bme280/driver-bme280.ino

```

<EssayerExemple id="environnement/driver-bme280" source="sample" />

Les exemples **STeaMi → BME280** estiment aussi l'altitude (**Altitude**), le point de rosée (**DewPointMonitor**) et le confort d'une pièce (**ComfortZone**).

Exemples à essayer sur la carte : [Exemples BME280](/docs/software/arduino/reference/exemples/bme280).

</Release>
</ReleaseTabs>

## Essayer

[![V1a et V1b : le WSEN-HIDS lit humidité et température, avec un chauffage intégré ; le WSEN-PADS lit pression et température, avec un filtre. V1c : le BME280 lit les trois mesures, avec échantillons et filtre réglables](/img/diagrams/environnement-pilote.svg)](pathname:///img/diagrams/environnement-pilote.svg)

1. Choisir l'onglet de sa carte, téléverser le croquis et ouvrir le moniteur série : une ligne s'écrit chaque seconde, avec la température, l'humidité et la pression.
2. Poser la main sur la carte : la température monte peu à peu.
3. Souffler de près sur la carte : l'humidité monte, puis redescend.

## Comment ça marche

Ces croquis créent leur propre pilote : ils lisent la mesure du capteur sans la calibration de la zone de configuration du DAPLink. Pour une température calibrée, utiliser `SteamiTemperature` (voir [Mesurer la température, l'humidité et la pression](/docs/software/arduino/explorer/environnement/mesurer)).
