---
title: 'Exemple CompassCalibration : calibration de la boussole'
sidebar_position: 7
sidebar_label: 'Calibration de la boussole'
description: 'Exemple CompassCalibration de la bibliothèque Arduino STeaMi : calibrer la boussole avec les boutons A et B, avec ou sans enregistrement dans la zone de configuration.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple CompassCalibration : calibration de la boussole

Exemple **CompassCalibration** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : calibrer la boussole après un appui sur A (avec enregistrement dans la zone de configuration, pour qu'elle reste juste après un redémarrage) ou sur B (sans rien écrire).

## Ce qu'on observe

La console écrit `Press A to calibrate and save, B to calibrate without saving.`, puis chaque seconde le cap, comme [Compass](./boussole.md), par exemple `273 deg W`. Après un appui sur A ou sur B, la console écrit `Calibrating for 12 s: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite, après A, `Calibration saved: it stays after a reset.`, ou `Not saved: the board was not turned enough, a reading failed, or the config zone could not be written.` ; après B, `Calibration done (in RAM only).`, ou `Calibration failed: the board was not turned enough, or a reading failed.`

[![Appuyer sur A, tourner la carte dans tous les sens pendant 12 secondes : la calibration est enregistrée, puis le cap s'écrit chaque seconde. Le bouton B calibre sans enregistrer.](/img/diagrams/exemple-calibration-boussole-arduino.svg)](pathname:///img/diagrams/exemple-calibration-boussole-arduino.svg)

Cet exemple **modifie la carte** : un appui sur A écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). La zone est effacée puis réécrite ; ses autres réglages sont gardés.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/CompassCalibration/CompassCalibration.ino

```

<EssayerExemple
  id="STEAMI_BOARD/CompassCalibration"
  confirmation="Un appui sur A écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink : la zone est effacée puis réécrite, ses autres réglages sont gardés."
/>

## Comment ça marche

`compass.calibrate(12, save)` fait la même calibration que `calibrate(12)` dans [Compass](./boussole.md). Avec `save` à `true`, il l'enregistre ensuite dans la zone de configuration : après un redémarrage, `SteamiCompass` et `SteamiMagnetometer` l'appliquent d'eux-mêmes dans `begin()`, et la boussole est juste sans nouvelle calibration. Avec `false`, la calibration reste en mémoire vive jusqu'au redémarrage.

La bibliothèque vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `false`, avec ou sans `save`, et rien n'est écrit. Avec `save` à `true`, il renvoie aussi `false` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](/docs/software/arduino/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration).

La boucle lit les boutons toutes les 5 ms environ, et n'écrit le cap que si une seconde s'est écoulée depuis la ligne précédente. Si le capteur ne répond pas, la console écrit `No compass: no answer`, et le cap ne s'écrit pas.

## En MicroPython

Le même exemple s'appelle [Calibration de la boussole](../../../../../micropython/reference/exemples/steami-board/mouvement/calibration-boussole.md) dans la couche `steami` de MicroPython : `Compass` à la place de `SteamiCompass`. Seul le bouton A y calibre, et l'enregistrement est toujours fait (`calibrate(12, save=True)`) ; la console écrit d'autres messages (`Press A, then turn the board in every direction for 12 s.`) et le cap s'écrit deux fois par seconde.
