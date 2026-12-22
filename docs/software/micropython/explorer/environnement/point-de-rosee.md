---
title: Le point de rosée
sidebar_position: 2
description: 'La température à laquelle la buée apparaît.'
---

<!-- cspell:ignore activites projets -->

# Le point de rosée

Ce programme écrit chaque seconde l'humidité de l'air et son point de rosée. Souffler doucement sur la carte fait monter les deux valeurs.

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

Le point de rosée est la température à laquelle il faudrait refroidir l'air pour que l'eau qu'il contient commence à se déposer, comme la buée sur une vitre froide. Plus il est proche de la température de l'air, plus l'air est humide. `dew_point()` le calcule en °C, avec la formule de Magnus, la même sur les trois releases, à partir d'une mesure de l'humidité et de la température que donne `Temperature`, avec sa calibration `tc` si la carte en a une (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)).

`dew_point()` renvoie `nan` quand l'humidité ou la température manque ; un capteur de température absent est signalé sous le nom `Temperature`.

L'exemple [`humidity.py`](/docs/software/micropython/reference/exemples/steami-board/environnement/humidite) écrit au démarrage `Humidity sensor:` suivi du nom de la puce (`BME280` sur une V1c, `WSEN-HIDS` sur une V1a ou une V1b), ou `No humidity sensor:` suivi de la cause. Il affiche ensuite chaque seconde l'humidité relative et le point de rosée, par exemple `45.2 %RH, dew point 11.3 C` ; quand le point de rosée n'est pas calculable, seule l'humidité s'affiche, et rien ne s'affiche tant que l'humidité manque.
