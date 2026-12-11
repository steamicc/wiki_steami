---
title: "Humidité"
sidebar_position: 2
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Humidité

<!-- ORIGINE steami-board.md#humidity : humidity -->
**Ce qu'on observe** : `Humidity sensor: BME280` sur une V1c, puis l'humidité et le point de rosée une fois par seconde, par exemple `45.2 %RH, dew point 10.8 C`.

```python file=.external/micropython-steami-lib/lib/steami/examples/humidity.py

```

**Comment ça marche** : `Humidity` utilise le BME280 sur une V1c et le WSEN-HIDS sur une V1a ou une V1b ; il n'y a pas de second choix, le WSEN-PADS ne mesurant pas l'humidité. `read()` donne l'**humidité relative**, en % (`%RH`) : la quantité de vapeur d'eau dans l'air, rapportée au maximum que l'air peut contenir à sa température. Elle change donc avec la température, même sans apport d'eau. Comme pour la température, une lecture manquée (`nan`) n'écrit rien.

`dew_point()` donne le **point de rosée**, en degrés Celsius : la température à laquelle la vapeur d'eau de l'air commencerait à se déposer, comme la buée sur une vitre froide. La classe le calcule avec la formule de Magnus, la même sur les trois releases, à partir d'un nouveau `read()` et de la température de `Temperature`, calibration `tc` comprise. Quand l'une des deux manque, `dew_point()` renvoie `nan` et la ligne ne donne que l'humidité. Voir aussi [Le point de rosée](/docs/software/micropython/capteurs/environnement#le-point-de-rosée).

Les exemples Arduino équivalents sont [Humidity](/docs/software/arduino/exemples/steami-board/environnement/humidite) et [DewPoint](/docs/software/arduino/exemples/steami-board/environnement/point-de-rosee).
