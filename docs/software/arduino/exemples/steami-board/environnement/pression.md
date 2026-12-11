---
title: "Pression"
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Pression

<!-- ORIGINE steami-board.md#pressure : Pressure -->
**Ce qu'on observe** : `Pressure sensor: BME280` sur une V1c, puis chaque seconde la pression et l'altitude qu'on en déduit, par exemple `1008.4 hPa, 41 m`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Pressure/Pressure.ino

```

**Comment ça marche** : `SteamiPressure` utilise le BME280 sur une V1c et le WSEN-PADS sur une V1a ou une V1b. `read()` donne la pression de l'air en hectopascals. `altitude()` refait une mesure et la convertit en mètres, avec la même formule sur toutes les releases : `44330 × (1 − (P / 1013,25)^0,1903)`, où 1013,25 hPa est la pression standard au niveau de la mer.

Cette altitude n'est qu'une estimation : la pression au niveau de la mer change avec la météo, de plusieurs hectopascals d'un jour à l'autre, et près du niveau de la mer 1 hPa correspond à environ 8 m. L'altitude affichée peut donc être fausse de plusieurs dizaines de mètres et varier dans la journée sans que la carte bouge. `altitude(1020.0)`, avec la pression du jour ramenée au niveau de la mer, donne une meilleure estimation (voir [Pression, humidité et température](../../../capteurs/environnement.md)).

<EssayerExemple id="STEAMI_BOARD/Pressure" />
