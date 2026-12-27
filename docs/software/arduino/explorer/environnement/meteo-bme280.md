---
title: Suivre le temps qu'il fait (V1c)
sidebar_position: 3
description: 'Les mesures du BME280 et la tendance de la pression, dans le moniteur série.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Suivre le temps qu'il fait (V1c)

![Un nuage passe devant le soleil derrière la fenêtre ; un personnage trace une courbe qui descend](/img/software/explorer/environnement-meteo-banniere.webp)

Ce croquis demande le capteur BME280, présent sur la V1c seulement. Il compare chaque mesure de pression à la précédente et n'enregistre rien : le programme MicroPython de la page [Suivre le temps qu'il fait (V1c)](/docs/software/micropython/explorer/environnement/meteo-bme280), lui, écrit ses mesures dans un fichier.

```cpp file=.external/arduino-steami-sample/examples/bme280/weather-station/weather-station.ino

```

<EssayerExemple id="bme280/weather-station" source="sample" />

## Essayer

[![Une mesure toutes les 10 secondes : n/a pour la première, stable tant que la carte ne bouge pas, en baisse après un étage monté, en hausse après un étage descendu](/img/diagrams/environnement-meteo-bme280-tendance.svg)](pathname:///img/diagrams/environnement-meteo-bme280-tendance.svg)

1. Ouvrir le moniteur série : après `Station météo lancée.`, une première ligne donne la température, l'humidité, la pression et sa **tendance**, par exemple `T = 22.9 C  |  H = 35 %  |  P = 991.9 hPa  |  tendance : n/a`. Il n'y a pas encore de mesure précédente.
2. Laisser la carte sur la table : une ligne s'écrit toutes les 10 secondes, en général avec `tendance : stable`.
3. Monter un étage avec la carte entre deux lignes : la tendance passe à `en baisse`, car la pression baisse quand on s'élève.
4. Redescendre : la tendance passe à `en hausse`.

## Comment ça marche

Ce croquis met le capteur en mesure continue. Dans `setup()`, `setOversampling()` et `setIirFilter()` reprennent les réglages que la fiche technique de Bosch conseille pour une station météo : un seul échantillon par grandeur et pas de filtre. Ce sont aussi ceux que laisse `begin()` : ces deux lignes les rendent visibles dans le programme. La fiche conseille aussi une mesure forcée par minute ; l'exemple s'en écarte et choisit la mesure continue. `setContinuous(BME280_STANDBY_1000_MS)` la lance : le capteur mesure pendant une dizaine de millisecondes, se repose une seconde, et recommence. Le `delay(sensor.measurementTimeMs() + 10)`, soit 20 ms ici, laisse finir la première mesure : avant elle, les registres de mesure du capteur contiennent encore une ancienne mesure, laissée par exemple par le programme précédent, ou aucune mesure juste après la mise sous tension.

Dans `loop()`, `read()` ne déclenche plus rien : il lit tout de suite la dernière mesure terminée, vieille d'une seconde au plus. Le capteur mesure environ une fois par seconde et le programme ne lit qu'une mesure sur dix : `REPORT_PERIOD_MS` règle le rythme des lignes, pas celui des mesures.

La tendance compare la pression à celle de la ligne précédente, gardée dans `lastPressure`, avec une marge de 0,1 hPa : au-delà, `en hausse` ou `en baisse` ; en deçà, `stable`. `lastPressure` vaut `NAN` au départ, d'où le `n/a` de la première ligne. Si la lecture échoue, le croquis écrit `Lecture du BME280 impossible.`. La météo change la pression de quelques hectopascals en plusieurs heures, bien moins de 0,1 hPa en 10 secondes : sur une table, la tendance reste en général `stable`. Pour suivre le temps qu'il fait, il faut comparer des mesures espacées d'une heure ou plus, en augmentant `REPORT_PERIOD_MS`.
