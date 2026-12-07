---
title: Température, humidité, pression
sidebar_position: 4
description: Mesurer la température, l'humidité, la pression et le point de rosée avec les blocs de la carte STeaMi.
---

# Température, humidité, pression

| Bloc (Capteurs › STeaMi)          | Ce qu'il donne                                                |
| --------------------------------- | ------------------------------------------------------------- |
| **température (°C)**              | la température de l'air près de la carte                      |
| **humidité relative (%)**         | de 0 à 100 %                                                  |
| **pression (hPa) / altitude (m)** | la pression de l'air, ou l'altitude qu'on en déduit           |
| **point de rosée (°C)**           | la température à laquelle l'humidité de l'air se condenserait |

## Mesurer la température, l’humidité et la pression

Ce programme affiche la température et une barre d'humidité, et écrit les trois mesures dans la console toutes les deux secondes :

![Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Météo, dessiner la valeur arrondie de la température avec 1 décimale en °C, dessiner une barre humidité sur 100, actualiser l'écran, écrire dans la console la température, l'humidité et la pression, attendre 2 secondes](/img/software/blocs/environnement-mesures.png)

![Photo de l'écran rond d'une V1c : Météo en titre, 25.2 °C au centre, une barre remplie au quart en bas](/img/software/blocs/environnement-mesures-v1c.png)

Dans la console, la température en °C, l'humidité en % et la pression en hPa :

```text
25.13
24.219726
1016.0648
```

```python run
import machine
from steami import Screen
from steami import Temperature
from steami import Humidity
from steami import Pressure
import utime

steami_screen = Screen()
steami_screen.begin()
steami_temperature = Temperature()
steami_humidity = Humidity()
steami_pressure = Pressure()

while True:
  steami_screen.clear()
  steami_screen.title(str('Météo'))
  steami_screen.value(round(steami_temperature.read(), 1), unit='°C')
  steami_screen.bar(steami_humidity.read(), 100)
  steami_screen.show()
  print(str(steami_temperature.read()))
  print(str(steami_humidity.read()))
  print(str(steami_pressure.read()))
  utime.sleep(2)
```

## Le point de rosée

![Programme en blocs : répéter indéfiniment, écrire le point de rosée dans la console, attendre 2 secondes](/img/software/blocs/environnement-rosee.png)

À 25 °C et 24 % d'humidité, la console écrit environ `3.3` : l'air devrait descendre à 3 °C pour que de la buée se forme.

```python run
import machine
from steami import Humidity
import utime

steami_humidity = Humidity()

while True:
  print(str(steami_humidity.dew_point()))
  utime.sleep(2)
```

## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BME280, WSEN-HIDS et WSEN-PADS donne accès à ce qu'elle ne propose pas, comme les modes de mesure et la fréquence des mesures. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS](../../micropython/capteurs/environnement#avec-les-pilotes-bme280-wsen-hids-et-wsen-pads).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/environnement) et [en Arduino](../../arduino/capteurs/environnement).
- [Température, humidité, pression en MicroPython](../../micropython/capteurs/environnement) : les pilotes BME280, WSEN-HIDS et WSEN-PADS.
