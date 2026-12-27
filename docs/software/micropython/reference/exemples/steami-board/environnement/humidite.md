---
title: 'Exemple humidity.py : humidité'
sidebar_position: 2
sidebar_label: 'Humidité'
description: "Exemple humidity.py de la couche steami de MicroPython : afficher l'humidité relative et le point de rosée, avec le même programme sur toutes les releases."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple humidity.py : humidité

Exemple `humidity.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire l'humidité de l'air et son point de rosée une fois par seconde, avec le même programme quel que soit le capteur de la carte.

## Ce qu'on observe

La console écrit `Humidity sensor: BME280` sur une V1c, puis l'humidité et le point de rosée une fois par seconde, par exemple `45.2 %RH, dew point 10.8 C`.

[![Au repos : 45.2 %RH, dew point 10.8 C. En soufflant doucement sur le capteur : 71.8 %RH, dew point 18.2 C.](/img/diagrams/exemple-humidite.svg)](pathname:///img/diagrams/exemple-humidite.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

## Comment ça marche

`Humidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b. Il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`nan`) n'écrit rien.

`dew_point()` donne le **point de rosée**, en degrés Celsius : la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. La classe le calcule avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `Temperature`, calibration `tc` comprise. Quand l'une des deux manque, `dew_point()` renvoie `nan` et la ligne ne donne que l'humidité.

Voir aussi [Le point de rosée](/docs/software/micropython/explorer/environnement/point-de-rosee).

## En Arduino

Les exemples équivalents de la bibliothèque Arduino sont [Humidity](../../../../../arduino/reference/exemples/steami-board/environnement/humidite.md), qui écrit seulement l'humidité, et [DewPoint](../../../../../arduino/reference/exemples/steami-board/environnement/point-de-rosee.md), qui écrit l'humidité et le point de rosée comme cet exemple. Les classes s'appellent `SteamiHumidity` et `SteamiTemperature` à la place de `Humidity` et `Temperature`.
