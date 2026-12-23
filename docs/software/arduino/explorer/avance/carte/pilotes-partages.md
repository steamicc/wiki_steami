---
title: Les pilotes partagés
sidebar_position: 3.5
description: "Accéder au pilote d'un composant déjà créé par la bibliothèque, pour une mesure ou un réglage que les classes n'offrent pas."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Les pilotes partagés

Les classes par fonction couvrent l'usage courant. Pour une mesure ou un réglage qu'elles n'offrent pas, comme la proximité infrarouge de l'APDS-9960 ou la plage de mesure du gyroscope, le programme passe par le pilote partagé du composant. `Steami.isV1c()` et `Steami.isV1ab()` testent la release. `Steami.claim()` prépare le pilote d'un composant à la première demande et indique s'il répond : `SteamiStatus::OK` ou `SteamiStatus::NOT_RESPONDING`. Le pilote s'obtient par son accesseur, qui fait lui-même ce `claim()` :

| Composant | Valeur pour `Steami.claim()` | Accesseur            |
| --------- | ---------------------------- | -------------------- |
| BME280    | `SteamiChip::BME280`         | `Steami.bme280()`    |
| WSEN-HIDS | `SteamiChip::WSEN_HIDS`      | `Steami.wsenHids()`  |
| WSEN-PADS | `SteamiChip::WSEN_PADS`      | `Steami.wsenPads()`  |
| APDS-9960 | `SteamiChip::APDS9960`       | `Steami.apds9960()`  |
| ISM330DL  | `SteamiChip::ISM330DL`       | `Steami.ism330dl()`  |
| LIS2MDL   | `SteamiChip::LIS2MDL`        | `Steami.lis2mdl()`   |
| VL53L1X   | `SteamiChip::VL53L1X`        | `Steami.vl53l1x()`   |
| BQ27441   | `SteamiChip::BQ27441`        | `Steami.bq27441()`   |
| MCP23009E | `SteamiChip::MCP23009E`      | `Steami.mcp23009e()` |

Le microphone IMP34DT05 n'est pas sur le bus I²C : `Steami.claim()` ne le sert pas. Son pilote partagé s'obtient avec `steamiImp34dt05()`, de `<SteamiMicrophone.h>`, qui le démarre et renvoie `nullptr` s'il n'envoie aucun son (voir [Microphone : avec le pilote du composant](/docs/software/arduino/explorer/son/microphone/pilote)).

Ce programme fait à la main ce que fait `SteamiTemperature` : il affiche la température chaque seconde, avec le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b :

```cpp file=.external/arduino-steami-sample/examples/carte/drivers-partages/drivers-partages.ino

```

<EssayerExemple id="carte/drivers-partages" source="sample" />

Si le capteur ne répond pas, ou si une lecture échoue, la ligne affiche `nan` au lieu d'une température : l'exemple BoardInfo indique alors quel composant ne répond pas.

`Steami.has()` indique si la carte possède un composant pour une fonction : `TEMPERATURE`, `HUMIDITY`, `PRESSURE`, `DISTANCE`, `ACCELEROMETER`, `GYROSCOPE`, `MAGNETOMETER`, `COMPASS`, `LIGHT`, `COLOR`, `GESTURE`, `BATTERY`, `BUTTONS`, `SCREEN`, `MICROPHONE`, `PROXIMITY`, `PADS` ou `USB_FILE`. La V1c n'a pas de capteur de lumière, de couleur ni de gestes.

Un accesseur renvoie `nullptr`, un pointeur vide, si le composant ne répond pas ; ce résultat est gardé jusqu'au redémarrage. Il faut le tester avant d'utiliser `->`, sinon le programme plante : `SteamiBME280* capteur = Steami.bme280(); if (capteur != nullptr) { … }`. Tester `Steami.claim()` d'abord, comme dans l'exemple ci-dessus, revient au même. Les écrans ne sont pas partagés par `Steami` : ils se pilotent avec leur pilote, `SteamiSSD1327` ou `SteamiGC9A01` (voir [Pilotes SSD1327 et GC9A01](/docs/software/arduino/explorer/ecran/pilotes)).

Les classes par fonction utilisent ces mêmes pilotes. Au démarrage d'une classe de température, d'humidité, de pression, du mouvement, du magnétomètre, de la boussole ou du microphone, si la zone de configuration contient une calibration pour son composant (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)), elle est appliquée au pilote partagé. Ce pilote renvoie alors des mesures calibrées, et une calibration que le programme avait faite plus tôt sur ce pilote, comme un `calibrateTemperature()`, est remplacée. Pour le magnétomètre, seuls le cap (`headingFlatOnly()`) et `calibratedField()` profitent de la calibration : `magneticFieldUt()` et `magnitudeUt()` de `Steami.lis2mdl()` restent non corrigés, et `SteamiMagnetometer` donne le champ calibré en µT. De même, une fois la classe `SteamiAccelerometer` démarrée, `Steami.ism330dl()` mesure l'accélération sur la plage de ±8 g.
