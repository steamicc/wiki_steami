---
title: 'Exemple ScreenComfort : confort'
sidebar_position: 4
sidebar_label: 'Confort'
description: "Exemple ScreenComfort de la bibliothèque STeaMi : afficher la température et l'humidité côte à côte, avec un verdict de confort."
---

<!-- cspell:ignore ecran Ecran -->

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenComfort : confort

Exemple **ScreenComfort** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher la température et l'humidité côte à côte, de part et d'autre d'un trait vertical, avec un verdict de confort.

## Ce qu'on observe

L'écran affiche `Comfort` en haut, puis deux valeurs côte à côte, de part et d'autre d'un trait vertical gris foncé : à gauche, la température, par exemple `21.5`, sous le petit mot `TEMP` et au-dessus de `°C` ; à droite, l'humidité, par exemple `30.6`, sous `HUM` et au-dessus de `%`. En bas, deux lignes en vert : `Comfortable` quand la température est entre 19 et 24 °C et l'humidité entre 40 et 60 %, `Uncomfortable` sinon, puis le nom du capteur d'humidité, `BME280` sur une V1c. L'image est refaite chaque seconde. Sur une V1a ou une V1b, la même disposition s'affiche en niveaux de gris sur l'écran de 128 pixels, avec `WSEN-HIDS` en bas.

La console ne reçoit que les lignes de la bibliothèque. Si un capteur ne répond pas, elle reçoit le message `E11` ou `E10` de sa classe, selon d'où vient la release, comme pour [ScreenTemperature](./temperature.md), et l'écran affiche `--` à la place de sa valeur et `Uncomfortable` ; sans capteur d'humidité, le nom du capteur n'apparaît pas.

![Écran rond d'une V1c pendant l'exemple ScreenComfort : Comfort en haut ; à gauche d'un trait vertical, TEMP, 26.9 et °C ; à droite, HUM, 24.8 et % ; en bas, Uncomfortable et BME280 en vert](/img/software/arduino/steami-board-screen-comfort.webp)

Sur la capture, l'humidité de 24,8 % est sous 40 % : l'écran affiche `Uncomfortable`.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenComfort/ScreenComfort.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenComfort" />

## Comment ça marche

Les positions `SteamiAt` et les fonctions de mise en page sont décrites dans [Mettre en page avec SteamiScreen](../../../../explorer/ecran/widgets/index.md#mettre-en-page-avec-steamiscreen). Le programme lit une seule fois la température et l'humidité à chaque tour, dans `t` et `h` : l'écran et le test du confort utilisent les mêmes mesures. Ce test vaut `false` quand une mesure manque, car toute comparaison avec `NAN` est fausse : l'écran affiche alors `Uncomfortable`.

- `vline(x, y, h, couleur)` est une fonction de dessin de `SteamiDisplay` : elle trace un trait vertical de `h` pixels, de `(x, y)` vers le bas. Ici, le trait est sur la colonne du centre, part d'un demi-rayon au-dessus du centre et mesure un rayon : il est centré, et calculé à partir de `centerX()`, `centerY()` et `radius()` comme les formes de [Drawing](./formes.md).
- `value(t, "°C", SteamiAt::W, "TEMP")` place la température à gauche (`W`, ouest) et `value(h, "%", SteamiAt::E, "HUM")` l'humidité à droite (`E`, est). Chacune reste dans sa moitié de l'écran, avec son étiquette au-dessus, en petites lettres grises de 5 × 7 pixels (6 × 12 sur l'écran de 240), et son unité en dessous.
- À gauche et à droite, toute valeur qui n'est pas plus large que `88.8` (trois chiffres ou signes et un point) reçoit la même taille de chiffres : 16 pixels de haut sur l'écran de 128 et 32 sur celui de 240, comme au centre. Les deux valeurs côte à côte ont donc la même taille. Une valeur plus large passe à des chiffres plus petits.
- `subtitle(..., humidity.chip(), STEAMI_GREEN)` écrit les deux lignes du bas en vert : la couleur, en dernier argument, vaut pour toutes les lignes, si bien que `Uncomfortable` s'écrit aussi en vert. Plus la ligne la plus longue est large, plus le bloc part haut, pour que chaque ligne tienne dans le cercle : avec `Uncomfortable`, plus long, il est plus haut qu'avec `Comfortable`.

`SteamiAt` nomme neuf positions : le centre, `CENTER`, et les huit points cardinaux `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` et `NW`, le nord étant en haut de l'écran. `value()` et `text(texte, position)` les acceptent ; `title()` écrit au nord, et `subtitle()` part du sud.

## En MicroPython

L'exemple `ecran/deux-valeurs` fait la même chose avec les mêmes widgets : `title()`, `value()` avec `at="W"` ou `at="E"`, `subtitle()`. Il est montré dans la page [Titre, valeur et barre](../../../../../micropython/explorer/ecran/widgets/titre-valeur-barre.md#deux-valeurs-côte-à-côte).
