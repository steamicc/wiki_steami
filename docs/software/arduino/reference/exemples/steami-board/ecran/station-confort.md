---
title: 'Station de confort'
sidebar_position: 6
description: "Croquis station-env d'arduino-steami-sample : une station de confort sur un seul écran, avec une jauge de température, l'humidité, la pression et un verdict."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Station de confort

Croquis `station-env` du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), qui écrit ses textes en français.

**Objectif** : réunir la température, l'humidité et la pression sur un seul écran, avec un verdict de confort et une jauge dont la couleur suit ce verdict.

## Ce qu'on observe

Une station de confort sur un seul écran. Une jauge en anneau, ouverte en bas, suit le bord de l'écran, de `0` à `50` : elle se remplit en proportion de la température, dans une couleur qui dépend du confort. À l'intérieur, `CLIMAT` en gris en haut, la température au centre, par exemple `23.4`, avec `C` en dessous, puis deux lignes en gris foncé en bas : l'humidité et la pression, par exemple `H:45%  P:1008hPa`, et le verdict du confort. L'image est refaite chaque seconde. La console écrit au démarrage `Station climat démarrée`, puis chaque seconde les trois mesures, par exemple `T:23.4C  H:45.2%  P:1008hPa`.

Le verdict et la couleur de la jauge suivent ces règles, dans cet ordre :

| Verdict   | Couleur de la jauge | Condition                                                                       |
| --------- | ------------------- | ------------------------------------------------------------------------------- |
| `IDEAL`   | vert                | température de 18 à 26 °C, humidité de 40 à 60 % et pression de 1000 à 1025 hPa |
| `CHAUD`   | rouge               | sinon, température au-dessus de 30 °C ou humidité au-dessus de 75 %             |
| `FROID`   | gris                | sinon, température sous 15 °C ou humidité sous 25 %                             |
| `P BASSE` | gris                | sinon, pression sous 1000 hPa                                                   |
| `P HAUTE` | gris clair          | sinon, pression au-dessus de 1025 hPa                                           |
| `OK`      | blanc               | dans les autres cas                                                             |

La pression lue est celle du lieu, et non celle ramenée au niveau de la mer : près du niveau de la mer, elle baisse d'environ 1 hPa tous les 8 m. Dès quelques dizaines de mètres d'altitude, elle peut donc rester sous 1000 hPa même par beau temps, et le verdict ne jamais valoir `IDEAL`.

Si un capteur ne répond pas, la console reçoit le message codé de sa classe, comme pour [ScreenTemperature](./temperature.md) ; l'écran affiche alors `CLIMAT`, `--` au-dessus de `C` et `pas de mesure` en bas, sans jauge, et la console n'écrit plus de mesures.

## Le programme

```cpp file=.external/arduino-steami-sample/examples/steami-screen/station-env/station-env.ino

```

<EssayerExemple id="steami-screen/station-env" source="sample" />

## Comment ça marche

`SteamiTemperature`, `SteamiHumidity` et `SteamiPressure` utilisent le BME280 sur une V1c ; sur une V1a ou une V1b, la température vient du WSEN-HIDS (ou du WSEN-PADS), l'humidité du WSEN-HIDS et la pression du WSEN-PADS. Chaque `read()` renvoie `NAN` quand sa mesure manque, et `isnan()` le détecte : `dessinerAbsence()` dessine alors l'écran d'absence. Sinon, `constrain()` ramène l'humidité entre 0 et 100 %, puis `dessiner()` dessine l'écran :

- `verdictConfort()` teste les règles du tableau dans l'ordre et renvoie le texte du verdict ; elle écrit sa couleur dans `couleur`, passée par référence (`SteamiRgb&`). `CHAUD` ne s'affiche donc que si les conditions d'`IDEAL` ne sont pas toutes remplies.
- `gauge((int)temp, 0, 50, couleur)` trace l'anneau décrit dans [Jauge](../../../../explorer/ecran/widgets/jauge.md) (voir aussi [ScreenGauge](./jauge.md)), avec ses deux bornes, `0` et `50`, en petits chiffres gris à ses deux bouts. La partie remplie couvre la fraction `(int)temp / 50` de l'anneau : la température y compte en degrés entiers, tronquée. La jauge vient juste après `clear()`, pour que le texte s'écrive par-dessus.
- `value(temp, "C")` écrit la température avec un chiffre après le point, le réglage par défaut de `setDecimals()`.
- `snprintf()` prépare la ligne de l'humidité et de la pression, arrondies à l'unité par `lroundf()` ; `subtitle(ligne, texte)` écrit les deux lignes du bas en gris foncé, la couleur par défaut : seule la jauge prend la couleur du verdict.

`Serial.print(temp, 1)` écrit un nombre à virgule avec un chiffre après le point, et `Serial.print(pres, 0)` sans chiffre après le point.

## En MicroPython

Le même croquis existe en MicroPython sous le nom [Station de confort](../../../../../micropython/reference/exemples/steami-board/ecran/station-confort.md) (`station_env.py`).
