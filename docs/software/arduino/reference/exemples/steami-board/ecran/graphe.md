---
title: 'Exemple ScreenGraph : graphe'
sidebar_position: 8
sidebar_label: 'Graphe'
description: 'Exemple ScreenGraph de la bibliothèque STeaMi : tracer la courbe des 20 dernières mesures de pression (ou de lumière sur une V1a ou une V1b).'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenGraph : graphe

Exemple **ScreenGraph** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : tracer la courbe des 20 dernières mesures d'un capteur avec `SteamiHistory` et `graph()`.

## Ce qu'on observe

Sur une V1c, `Pressure` en haut, puis la dernière pression mesurée en hectopascals, sans décimale, par exemple `997`, en blanc. En dessous, un cadre : un axe vertical à gauche, un axe horizontal en bas, `1050` en haut et `950` en bas, en petits chiffres gris foncé à l'intérieur du cadre, et une ligne pointillée au milieu, à 1000 hPa. La courbe, en gris clair, relie les 20 dernières mesures, une par seconde : la plus ancienne à gauche, la plus récente à droite. Elle avance donc vers la gauche, et montre les 20 dernières secondes. En bas, `BME280` et `20s window` (fenêtre de 20 secondes) en gris foncé. Au démarrage, avant que 20 mesures soient gardées, la courbe s'étale déjà sur toute la largeur du cadre, avec des points plus espacés.

La pression ne change presque pas en 20 secondes : la courbe reste plate, comme sur la capture. Sur une V1a ou une V1b, l'exemple trace à la place la lumière reçue par l'APDS-9960, de 0 à 1000, avec `Light` en haut et `APDS-9960` en bas, sur l'écran de 128 pixels en niveaux de gris : masquer le capteur avec la main fait plonger la courbe. Ce nombre brut n'est pas une valeur en lux (voir [Light](../distance-lumiere/lumiere.md)).

La console ne reçoit que les lignes de la bibliothèque. Sur une V1c, il n'y a pas de message `E20` : l'exemple ne cherche pas le capteur de lumière sur une carte qui n'en a pas. Si le capteur de lumière d'une V1a ou d'une V1b ne répond pas au démarrage, l'exemple trace la pression. Si aucun capteur ne répond, chaque mesure vaut `NAN` : la courbe a un trou à sa place, l'écran affiche `--` à la place de la dernière valeur, et aucun nom de capteur en bas.

![Écran rond d'une V1c pendant l'exemple ScreenGraph : Pressure en haut, 1000 en blanc, un cadre avec 1050 en haut à gauche et 950 en bas à gauche, une courbe plate en gris clair au milieu, puis BME280 et 20s window en gris foncé en bas](/img/software/arduino/steami-board-screen-graph.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenGraph/ScreenGraph.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenGraph" />

## Comment ça marche

`SteamiHistory`, `graph()` et leurs options sont décrits dans [Graphe](../../../../explorer/ecran/widgets/graphe.md). Ici, `Steami.has(SteamiFunction::LIGHT)` dit si la release de la carte a un capteur de lumière, sans écrire de message (voir [Quand une fonction manque](/docs/software/arduino/explorer/avance/carte/toutes-les-cartes#quand-une-fonction-manque)). Sur une V1c, il vaut `false`, et `&&` n'appelle pas `light.begin()` : `hasLight` vaut `false`, et le programme lit la pression. Sur une V1a ou une V1b, `hasLight` vaut ce que renvoie `light.begin()`.

- `SteamiHistory<20> history;` garde les 20 dernières mesures. Un `NAN` est gardé, et laisse un trou dans la courbe.
- `graph(history, 950, 1050)` dessine tout le reste du graphe : la partie entière de la dernière valeur au-dessus du cadre, les deux bornes à l'intérieur, la ligne pointillée du milieu, les axes et la courbe. Il ne faut pas y ajouter de `value()`, qui écrirait la valeur une seconde fois. Une valeur hors des bornes reste sur le bord du cadre : une lumière au-dessus de 1000 reste en haut. Avec moins de 2 mesures, le cadre s'affiche sans courbe.
- Un quatrième argument facultatif change la couleur de la courbe, gris clair (`STEAMI_LIGHT`) par défaut, comme le rouge de la [station météo](/docs/software/arduino/projets/instruments/weather-station).
- `subtitle(..., "20s window")` écrit deux lignes en bas : le nom du capteur, puis la durée que montre la courbe.

## En MicroPython

Le même exemple s'appelle [Graphe](../../../../../micropython/reference/exemples/steami-board/ecran/graphe.md) en MicroPython.
