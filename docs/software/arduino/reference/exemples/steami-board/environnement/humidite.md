---
title: 'Exemple Humidity : humidité'
sidebar_position: 2
sidebar_label: 'Humidité'
description: "Exemple Humidity de la bibliothèque STeaMi pour Arduino : afficher l'humidité relative de l'air, avec le même croquis sur toutes les releases."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Humidity : humidité

Exemple **Humidity** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire l'humidité relative de l'air une fois par seconde, avec le même croquis quel que soit le capteur de la carte.

## Ce qu'on observe

La console écrit `Humidity sensor: BME280` sur une V1c, puis l'humidité une fois par seconde, par exemple `45.2 %RH`.

[![Au repos : 45.2 %RH. En soufflant doucement sur le capteur : 71.8 %RH.](/img/diagrams/exemple-humidite-arduino.svg)](pathname:///img/diagrams/exemple-humidite-arduino.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Humidity/Humidity.ino

```

<EssayerExemple id="STEAMI_BOARD/Humidity" />

## Comment ça marche

`SteamiHumidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b. Il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`NAN`) n'écrit rien.

## En MicroPython

Le même exemple s'appelle [humidity.py](../../../../../micropython/reference/exemples/steami-board/environnement/humidite.md) dans la couche `steami` de MicroPython : `Humidity` à la place de `SteamiHumidity`. Il écrit en plus le point de rosée sur chaque ligne ; l'équivalent Arduino de cette version est [Point de rosée](point-de-rosee.md).
