---
title: Mesurer la température, l'humidité et la pression
sidebar_position: 1
description: "Les trois mesures et l'altitude, dans le même programme."
---

<!-- cspell:ignore activites projets -->

# Mesurer la température, l'humidité et la pression

![Trois personnages regardent un thermomètre, des gouttes d'eau et un baromètre](/img/software/explorer/environnement-mesurer-banniere.webp)

Ce programme écrit chaque seconde dans la console la température, l'humidité, la pression et l'altitude sur une ligne.

```python file=.external/micropython-steami-sample/examples/environnement/meteo/main.py

```

**Dossier** : <LienSample id="environnement/meteo" />.

## Essayer

[![Trois gestes : la main sur la carte fait monter la température, souffler de près fait monter l'humidité, monter un étage fait baisser la pression](/img/diagrams/environnement-mesurer.svg)](pathname:///img/diagrams/environnement-mesurer.svg)

1. Lancer le programme : la console écrit trois lignes `Composant :`, une par mesure, puis une ligne par seconde, par exemple `23.0 °C  35 %  991.9 hPa  180 m`.
2. Poser la main sur la carte : la température monte peu à peu.
3. Souffler de près sur la carte : l'humidité monte, puis redescend.
4. Monter un étage avec la carte : la pression baisse d'environ 0,4 hPa et l'altitude augmente d'environ 3 m.
5. Poser un thermomètre à côté de la carte, attendre une dizaine de minutes, puis comparer. Sans calibration, une V1c affiche environ 5 °C de plus que l'air, car la carte chauffe : voir [Calibrer la température](/docs/software/micropython/parcours/calibrer/temperature).

## Comment ça marche

`Temperature` donne la température en °C, `Humidity` l'humidité relative en % et `Pressure` la pression en hPa. Sur une V1c, les trois classes utilisent le BME280 et le programme affiche trois fois `Composant : BME280` ; sur une V1a ou une V1b, il affiche `WSEN-HIDS` pour la température et l'humidité, `WSEN-PADS` pour la pression. Si le capteur ne répond pas, les lectures renvoient `nan`.

`altitude()` donne l'altitude en mètres avec la pression standard au niveau de la mer, 1013,25 hPa. Pour une meilleure estimation, lui passer la pression du jour, ramenée au niveau de la mer : `pression.altitude(1020.0)`. La formule est la même sur toutes les releases.

La calibration de la température enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)). `temperature.set_offset(-0.5)` ajoute en plus un décalage, en °C, à chaque `read()` de cet objet.
