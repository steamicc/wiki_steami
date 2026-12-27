---
title: 'Exemple Distance : distance'
sidebar_position: 1
sidebar_label: 'Distance'
description: 'Exemple Distance de la bibliothèque Arduino STeaMi : écrire chaque seconde la distance mesurée par le capteur de la carte, en millimètres et en centimètres.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Distance : distance

Exemple **Distance** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire une fois par seconde la distance de l'obstacle le plus proche, en millimètres et en centimètres, avec le même croquis sur les trois releases.

## Ce qu'on observe

La console écrit `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure à temps.

[![La carte est à plat sur la table. La main à 45 cm au-dessus : la console écrit 450 mm (45.0 cm). La main plus près : 182 mm (18.2 cm).](/img/diagrams/exemple-distance.svg)](pathname:///img/diagrams/exemple-distance.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Distance/Distance.ino

```

<EssayerExemple id="STEAMI_BOARD/Distance" />

## Comment ça marche

`SteamiDistance` utilise le VL53L1X, présent sur les trois releases. `read()` appelle `distanceMm()` du driver (voir [le driver VL53L1X](../../vl53l1x.md#le-driver-en-bref)) et renvoie des millimètres, ou `-1` quand le capteur ne répond pas ou que l'attente du driver expire. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Les exemples de la page [VL53L1X](../../vl53l1x.md) vont plus loin avec ce capteur (alarme, radar de recul, compteur de passages).

## En MicroPython

Le même exemple s'appelle [Distance](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/distance.md) dans la couche `steami` de MicroPython : `Distance` à la place de `SteamiDistance`, les mêmes lignes dans la console.
