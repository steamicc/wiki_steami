---
title: Mesurer la température, l'humidité et la pression
sidebar_position: 1
description: "La température et l'humidité sur l'écran, les trois mesures dans la console."
---

<!-- cspell:ignore activites projets -->

# Mesurer la température, l'humidité et la pression

![Trois personnages regardent un thermomètre, des gouttes d'eau et un baromètre](/img/software/explorer/environnement-mesurer-banniere.webp)

Ce programme affiche la température et une barre d'humidité, et écrit les trois mesures dans la console toutes les deux secondes :

<Blocs sample="environnement/meteo" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Météo, afficher la valeur arrondie de la température avec 1 décimale en °C, afficher la barre humidité sur 100, actualiser l'écran, écrire dans la console la température, l'humidité et la pression, attendre 2 secondes" />

## Essayer

[![Trois gestes : la main sur la carte fait monter la température, souffler de près fait monter l'humidité, monter un étage fait baisser la pression](/img/diagrams/environnement-mesurer.svg)](pathname:///img/diagrams/environnement-mesurer.svg)

1. Lancer le programme : l'écran affiche « Météo », la température et une barre d'humidité. Toutes les deux secondes, la console écrit trois nombres, un par ligne.
2. Poser la main sur la carte : la température de l'écran monte peu à peu.
3. Souffler de près sur la carte : la barre se remplit, puis se vide un peu.
4. Monter un étage avec la carte : dans la console, la pression, le troisième nombre, baisse d'environ 0,4.
5. Poser un thermomètre à côté de la carte, attendre une dizaine de minutes, puis comparer. Sans calibration, une V1c affiche environ 5 °C de plus que l'air, car la carte chauffe.

## Comment ça marche

L'écran, avec 26,8 °C et une barre remplie au quart :

![Écran rond de 240 pixels d'une V1c : Météo en titre, 26.8 °C au centre, une barre remplie au quart en bas](/img/software/blocs/environnement-mesures-v1c.webp)

Dans la console, la température en °C, l'humidité en % et la pression en hPa :

```text
25.13
24.219726
1016.0648
```
