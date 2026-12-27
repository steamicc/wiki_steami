---
title: 'Exemple Proximity : proximité'
sidebar_position: 2
sidebar_label: 'Proximité'
description: "Exemple Proximity de la bibliothèque Arduino STeaMi : écrire la proximité d'une main, de 0 à 254, cinq fois par seconde."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Proximity : proximité

Exemple **Proximity** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire cinq fois par seconde une valeur de proximité de 0 à 254, qui augmente quand une main s'approche du capteur.

## Ce qu'on observe

La console écrit `Proximity sensor: VL53L1X`, puis cinq fois par seconde la proximité, de 0 à 254, par exemple `proximity 180 near`. La valeur augmente quand la main s'approche du capteur ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `proximity 0`.

[![Rien devant la carte : la console écrit proximity 0. La main à quelques centimètres : proximity 180 near.](/img/diagrams/exemple-proximite-arduino.svg)](pathname:///img/diagrams/exemple-proximite-arduino.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

<EssayerExemple id="STEAMI_BOARD/Proximity" />

## Comment ça marche

`SteamiProximity` utilise le même VL53L1X que `SteamiDistance`, avec le même driver partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, comme pour `SteamiDistance`, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` refait une mesure et vaut `true` sous 100 mm ; `isNear(50)` change ce seuil. Voir aussi [Mesurer la proximité](/docs/software/arduino/explorer/distance/proximite).

## En MicroPython

Le même exemple s'appelle [Proximity](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/proximite.md) dans la couche `steami` de MicroPython : `Proximity` à la place de `SteamiProximity`. Il écrit en plus une jauge de 20 caractères, deux fois par seconde.
