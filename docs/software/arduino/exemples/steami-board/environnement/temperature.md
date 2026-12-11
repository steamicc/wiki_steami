---
title: "Température"
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Température

<!-- ORIGINE steami-board.md#temperature : Temperature -->
**Ce qu'on observe** : la console écrit le capteur utilisé, `Temperature sensor: BME280` sur une V1c, puis la température une fois par seconde, par exemple `23.4 C`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Temperature/Temperature.ino

```

**Comment ça marche** : sur une V1c, `SteamiTemperature` utilise le [BME280](/docs/hardware/main-components/sensors/bme280). Sur une V1a ou une V1b, elle essaie le [WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids), puis le [WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads) si le premier ne répond pas : les deux mesurent aussi la température. Le reste du programme est le même sur toutes les cartes ; seul `chip()` dit quel composant a répondu.

`read()` renvoie des degrés Celsius, avec la calibration `tc` de la zone de configuration quand elle existe (voir [Calibrations](../../../carte.md#calibrations)), ou `NAN` quand la mesure manque : l'exemple n'écrit alors rien. Le détail de la classe est dans [Pression, humidité et température](../../../capteurs/environnement.md).

<EssayerExemple id="STEAMI_BOARD/Temperature" />
