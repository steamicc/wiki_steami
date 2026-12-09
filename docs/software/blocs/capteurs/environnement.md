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

<Blocs sample="environnement/meteo" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Météo, dessiner la valeur arrondie de la température avec 1 décimale en °C, dessiner une barre humidité sur 100, actualiser l'écran, écrire dans la console la température, l'humidité et la pression, attendre 2 secondes" />

![Écran rond de 240 pixels d'une V1c : Météo en titre, 26.8 °C au centre, une barre remplie au quart en bas](/img/software/blocs/environnement-mesures-v1c.png)

Dans la console, la température en °C, l'humidité en % et la pression en hPa :

```text
25.13
24.219726
1016.0648
```

## Le point de rosée

<Blocs sample="environnement/rosee" alt="Programme en blocs : répéter indéfiniment, écrire le point de rosée dans la console, attendre 2 secondes" />

À 25 °C et 24 % d'humidité, la console écrit une valeur proche de 3 : l'air devrait descendre à 3 °C pour que de la buée se forme.

## Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BME280, WSEN-HIDS et WSEN-PADS donne accès à ce qu'elle ne propose pas, comme les modes de mesure et la fréquence des mesures. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS](../../micropython/capteurs/environnement.md#avec-les-pilotes-bme280-wsen-hids-et-wsen-pads).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/environnement.md) et [en Arduino](../../arduino/capteurs/environnement.md).
- [Température, humidité, pression en MicroPython](../../micropython/capteurs/environnement.md) : les pilotes BME280, WSEN-HIDS et WSEN-PADS.
