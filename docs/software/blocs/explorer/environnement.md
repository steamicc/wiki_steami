---
title: Température, humidité, pression
sidebar_position: 6
description: Mesurer la température, l'humidité, la pression et le point de rosée avec les blocs de la carte STeaMi.
---

# Température, humidité, pression

| Bloc (Capteurs › STeaMi)                                                 | Ce qu'il donne                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| **[BME280] humidité**, choix **humidité** ou **température**             | l'humidité relative, de 0 à 100 %, ou la température de l'air près de la carte, en °C |
| **[BME280] pression**, choix **pression** ou **température**             | la pression de l'air, en hPa, ou la température                                       |
| **[BME280] altitude (m) pour une pression au niveau de la mer de … hPa** | l'altitude qu'on déduit de la pression                                                |
| **[BME280] point de rosée (°C)**                                         | la température à laquelle l'humidité de l'air se condenserait                         |

Sur une V1a ou une V1b, les mêmes blocs s'appellent **[WSEN_HIDS] humidité** et **[WSEN_PADS] pression** : voir [Quel composant pour quelle fonction](./avance/carte.md#quel-composant-pour-quelle-fonction).

## Mesurer la température, l’humidité et la pression

Ce programme affiche la température et une barre d'humidité, et écrit les trois mesures dans la console toutes les deux secondes :

<Blocs sample="environnement/meteo" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Météo, afficher la valeur arrondie de la température avec 1 décimale en °C, afficher la barre humidité sur 100, actualiser l'écran, écrire dans la console la température, l'humidité et la pression, attendre 2 secondes" />

![Écran rond de 240 pixels d'une V1c : Météo en titre, 26.8 °C au centre, une barre remplie au quart en bas](/img/software/blocs/environnement-mesures-v1c.webp)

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

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote BME280, WSEN-HIDS et WSEN-PADS donne accès à ce qu'elle ne propose pas, comme les modes de mesure et la fréquence des mesures. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec les pilotes BME280, WSEN-HIDS et WSEN-PADS](../../micropython/explorer/environnement.md#avec-les-pilotes-bme280-wsen-hids-et-wsen-pads).

## Voir aussi

- La même page [en MicroPython](../../micropython/explorer/environnement.md) et [en Arduino](../../arduino/explorer/environnement.md).
- [Température, humidité, pression en MicroPython](../../micropython/explorer/environnement.md) : les pilotes BME280, WSEN-HIDS et WSEN-PADS.
