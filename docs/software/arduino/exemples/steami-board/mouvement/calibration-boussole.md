---
title: "Calibration de la boussole"
sidebar_position: 7
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Calibration de la boussole

<!-- ORIGINE steami-board.md#compasscalibration : CompassCalibration -->
**Ce qu'on observe** : `Press A to calibrate and save, B to calibrate without saving.`, puis chaque seconde le cap, comme [Compass](./boussole.md), par exemple `273 deg W`. Après un appui sur A ou sur B, la console écrit `Calibrating for 12 s: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite, après A, `Calibration saved: it stays after a reset.`, ou `Not saved: the board was not turned enough, a reading failed, or the config zone could not be written.` ; après B, `Calibration done (in RAM only).`, ou `Calibration failed: the board was not turned enough, or a reading failed.`

Cet exemple **modifie la carte** : un appui sur A écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). La zone est effacée puis réécrite ; ses autres réglages sont gardés.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/CompassCalibration/CompassCalibration.ino

```

**Comment ça marche** : `compass.calibrate(12, save)` fait la même calibration que `calibrate(12)` dans [Compass](./boussole.md). Avec `save` à `true`, il l'enregistre ensuite dans la zone de configuration : après un redémarrage, `SteamiCompass` et `SteamiMagnetometer` l'appliquent d'eux-mêmes dans `begin()`, et la boussole est juste sans nouvelle calibration. Avec `false`, la calibration reste en mémoire vive jusqu'au redémarrage.

La bibliothèque vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `false`, avec ou sans `save`, et rien n'est écrit. Avec `save` à `true`, il renvoie aussi `false` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](../../../capteurs/boussole.md#enregistrer-la-calibration).

La boucle lit les boutons toutes les 5 ms environ, et n'écrit le cap que si une seconde s'est écoulée depuis la ligne précédente. Si le capteur ne répond pas, la console écrit `No compass: no answer`, et le cap ne s'écrit pas.

<EssayerExemple
  id="STEAMI_BOARD/CompassCalibration"
  confirmation="Un appui sur A écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink : la zone est effacée puis réécrite, ses autres réglages sont gardés."
/>
