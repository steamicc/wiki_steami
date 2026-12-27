---
title: 'Exemple Temperature : température'
sidebar_position: 1
sidebar_label: 'Température'
description: 'Exemple Temperature de la bibliothèque STeaMi pour Arduino : afficher la température de la carte, quel que soit le capteur qui la mesure.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Temperature : température

Exemple **Temperature** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire la température de la carte une fois par seconde, avec le même croquis quel que soit le capteur qui la mesure.

## Ce qu'on observe

La console écrit le capteur utilisé, `Temperature sensor: BME280` sur une V1c, puis la température une fois par seconde, par exemple `23.4 C`.

[![Carte au repos : 23.4 C. Un doigt posé sur le capteur, en haut à droite de l'écran : la valeur monte, par exemple 25.1 C.](/img/diagrams/exemple-temperature.svg)](pathname:///img/diagrams/exemple-temperature.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Temperature/Temperature.ino

```

<EssayerExemple id="STEAMI_BOARD/Temperature" />

## Comment ça marche

Sur une V1c, `SteamiTemperature` utilise le [BME280](/docs/hardware/main-components/sensors/bme280). Sur une V1a ou une V1b, elle essaie le [WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids), puis le [WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads) si le premier ne répond pas : les deux mesurent aussi la température. Le reste du programme est le même sur toutes les cartes ; seul `chip()` dit quel composant a répondu.

`read()` renvoie des degrés Celsius, avec la calibration `tc` de la zone de configuration quand elle existe (voir [Calibrations](../../../../explorer/avance/carte/index.md#calibrations)), ou `NAN` quand la mesure manque : l'exemple n'écrit alors rien. Le détail de la classe est dans [Pression, humidité et température](../../../../explorer/environnement/index.md).

## En MicroPython

Le même exemple s'appelle [temperature.py](../../../../../micropython/reference/exemples/steami-board/environnement/temperature.md) dans la couche `steami` de MicroPython : `Temperature` à la place de `SteamiTemperature`, les mêmes lignes dans la console.
