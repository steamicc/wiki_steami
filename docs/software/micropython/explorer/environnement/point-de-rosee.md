---
title: Le point de rosée
sidebar_position: 2
description: 'La température à laquelle la buée apparaît.'
---

<!-- cspell:ignore activites projets -->

# Le point de rosée

![De la buée couvre un grand verre d'eau glacée ; un personnage essuie ses lunettes embuées](/img/software/explorer/environnement-point-de-rosee-banniere.webp)

Ce programme écrit chaque seconde l'humidité de l'air et son point de rosée.

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

## Essayer

[![Deux pièces à 25 °C avec une vitre à 10 °C. À 24 % d'humidité, le point de rosée est à 3 °C : pas de buée. À 70 %, il est à 19 °C : la vitre est plus froide que lui et la buée apparaît](/img/diagrams/environnement-point-de-rosee.svg)](pathname:///img/diagrams/environnement-point-de-rosee.svg)

1. Lancer le programme : la console écrit `Humidity sensor:` suivi du nom de la puce, puis une ligne par seconde, par exemple `45.2 %RH, dew point 11.3 C`.
2. Souffler doucement sur la carte : l'humidité et le point de rosée montent.
3. Attendre un peu : les deux valeurs redescendent.
4. Sortir une bouteille du réfrigérateur : si sa surface est plus froide que le point de rosée affiché, la buée s'y dépose.

## Comment ça marche

Le point de rosée est la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air est humide. `dew_point()` le calcule en °C, avec la formule de Magnus, la même sur les trois releases, à partir d'une mesure de l'humidité et de la température que donne `Temperature`, avec sa calibration `tc` si la carte en a une (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)).

`dew_point()` renvoie `nan` quand l'humidité ou la température manque ; un capteur de température absent est signalé sous le nom `Temperature`.

L'exemple [`humidity.py`](/docs/software/micropython/reference/exemples/steami-board/environnement/humidite) écrit au démarrage `Humidity sensor:` suivi du nom de la puce (`BME280` sur une V1c, `WSEN-HIDS` sur une V1a ou une V1b), ou `No humidity sensor:` suivi de la cause. Ensuite, quand le point de rosée n'est pas calculable, seule l'humidité s'affiche, et rien ne s'affiche tant que l'humidité manque.
