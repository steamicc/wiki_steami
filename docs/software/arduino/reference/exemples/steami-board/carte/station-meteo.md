---
title: 'Station météo'
sidebar_position: 4
description: "Croquis weather-station d'arduino-steami-sample : une station météo sur quatre pages de l'écran (température, humidité, pression, boussole), changées avec les boutons."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Station météo

Croquis **WeatherStation**, qui vient du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), sous le nom `weather-station`, et écrit ses titres en français.

**Objectif** : afficher sur l'écran de la carte la température, l'humidité, la pression et le cap de la boussole, une page chacun, avec le même croquis sur toutes les releases.

## Ce qu'on observe

Une station météo sur quatre pages, en commençant par la première :

- **Température** : `Température` en haut, la température au centre, par exemple `27.0`, et `°C` en dessous ;
- **Humidité** : une jauge bleue autour de l'écran, de `0` à `100`, avec `Humidité` en haut, l'humidité, par exemple `28.5`, et `%` en dessous ;
- **Pression** : `Pression` en haut, la dernière pression, par exemple `997`, puis le graphe des dernières pressions entre 950 et 1050 hPa, avec une courbe rouge, et `hPa` en bas ;
- **Boussole** : la rose des vents de [ScreenCompass](../ecran/boussole.md), seule, sans texte.

Le bouton RIGHT du D-PAD ou le bouton A passe à la page suivante, et revient à la première après la dernière. LEFT ou B revient à la page précédente. Sur une V1a ou une V1b, une main qui balaie le capteur de gestes vers la droite passe aussi à la page suivante. La boucle ne lit les boutons qu'une fois par image, toutes les 200 ms au moins, et environ 260 ms sur une V1c. D'après le code de la bibliothèque, un appui bref fait entre deux lectures suffit : la lecture suivante le retrouve, et la page change à l'image suivante. En revanche, deux appuis sur le même bouton pendant une image ne changent la page qu'une fois. Pour le D-PAD, la limite vaut aussi pour deux flèches différentes : l'extenseur ne garde que le premier changement, si bien qu'une tape sur RIGHT puis une tape sur LEFT pendant la même image font avancer la page au lieu de la laisser en place. A et B, eux, gardent chacun leur appui : une tape sur A puis une tape sur B pendant une image laissent la page en place (voir [Les appuis brefs entre deux appels](../../../../explorer/led-boutons/boutons.md#les-appuis-brefs-entre-deux-appels)). Sur une V1a ou une V1b, les pages s'affichent en niveaux de gris sur l'écran de 128 pixels ; la jauge bleue y devient un gris plus clair que son fond, pour s'en distinguer.

La pression est mesurée à chaque tour de la boucle, quelle que soit la page affichée : en arrivant sur la page Pression, la courbe montre déjà les 40 dernières mesures, soit environ les 8 dernières secondes sur une V1a ou une V1b, et une dizaine sur une V1c, dont l'écran met plus de temps à s'afficher.

Au démarrage, sur une V1c, la console reçoit `[STeaMi] SteamiGesture: this STeaMi is a V1c, it has no gesture sensor (APDS-9960 is on V1a/V1b only). read() will return NONE. (E20)` : le programme continue avec les boutons seuls. Elle reçoit ensuite la liste des composants de la carte, comme dans [BoardInfo](./reconnaitre-la-carte.md) : `OK` pour ceux que l'exemple utilise, `not tried` pour les autres (mouvement, distance, batterie), `, calibrated` après un composant qui a reçu une calibration de la zone de configuration, et `GC9A01 screen OK` (`SSD1327 screen OK` sur une V1a ou une V1b). Si un capteur ne répond pas, sa page affiche `--` à la place de la valeur, la courbe de la pression a des trous, et la rose n'a pas d'aiguille.

![Écran rond d'une V1c pendant l'exemple WeatherStation, page Température : Température en haut, 27.0 en grands chiffres blancs et °C en dessous](/img/software/arduino/steami-board-screen-weather-temperature.webp)

![Page Humidité : une jauge bleue remplie depuis le bas à gauche sur un fond gris, 0 et 100 à ses deux bouts, Humidité en haut, 24.6 en grands chiffres blancs et % en dessous](/img/software/arduino/steami-board-screen-weather-humidity.webp)

![Page Pression : Pression en haut, 1000 en blanc, un cadre avec 1050 en haut et 950 en bas, une courbe rouge plate au milieu et hPa en bas](/img/software/arduino/steami-board-screen-weather-pressure.webp)

![Page Boussole : la rose des vents seule, avec son aiguille, sans autre texte que les lettres N, E, S et W](/img/software/arduino/steami-board-screen-weather-compass.webp)

## Le programme

```cpp file=.external/arduino-steami-sample/examples/steami-board/weather-station/weather-station.ino

```

<EssayerExemple id="steami-board/weather-station" source="sample" />

## Comment ça marche

`page` donne la page affichée, de 0 à 3, et `PAGES` leurs titres. `(page + 1) % 4` passe à la suivante et revient à 0 après 3 ; `(page + 3) % 4` revient à la précédente, et passe de 0 à 3, sans nombre négatif. Chaque page reprend un widget des exemples précédents :

- la page 0 écrit la valeur avec `value()`, comme [ScreenTemperature](../ecran/temperature.md) ;
- la page 1 trace d'abord `gauge(h, 0, 100, STEAMI_BLUE)`, la jauge de [ScreenGauge](../ecran/jauge.md) en bleu, puis écrit le titre et la valeur par-dessus ;
- la page 2 trace `graph(history, 950, 1050, STEAMI_RED)`, le graphe de [ScreenGraph](../ecran/graphe.md) en rouge. `SteamiHistory<40>` garde ici les 40 dernières pressions ;
- la page 3 dessine `compass(compass.heading())`, comme [ScreenCompass](../ecran/boussole.md) : la rose remplit l'écran, sans titre. La même remarque sur la calibration vaut ici.

`gesture.begin()` renvoie `false` sur une V1c, où l'APDS-9960 manque : `hasGesture` vaut alors `false`, et la boucle ne lit pas les gestes. `Steami.printInfo()`, appelé à la fin de `setup()`, écrit la liste des composants dans la console (voir [Afficher la carte détectée](../../../../explorer/avance/carte.md#afficher-la-carte-détectée)).

## En MicroPython

Le même exemple s'appelle [weather_station](../../../../../micropython/reference/exemples/steami-board/carte/station-meteo.md) dans MicroPython, où le programme vient du dépôt micropython-steami-sample : l'unité de la température y est `C` au lieu de `°C`, et son graphe a trois repères (`1050`, `1000`, `950`) au lieu de deux.
