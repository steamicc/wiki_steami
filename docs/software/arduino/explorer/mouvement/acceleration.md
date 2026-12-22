---
title: Accélération et vitesse de rotation
sidebar_position: 2
description: "Les trois axes de l'accéléromètre et du gyroscope."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Accélération et vitesse de rotation

Ce croquis écrit dans le moniteur série, cinq fois par seconde, l'accélération sur les trois axes et la vitesse de rotation autour de l'axe z, et `secousse !` quand la carte est secouée. Le schéma des axes est sur la page [Mouvement](/docs/software/arduino/explorer/mouvement#les-axes-de-la-carte).

```cpp file=.external/arduino-steami-sample/examples/mouvement/imu/imu.ino

```

<EssayerExemple id="mouvement/imu" source="sample" />

`SteamiAccelerometer` donne l'accélération en g, et `SteamiGyroscope` la vitesse de rotation autour de chaque axe, en degrés par seconde. `read()` renvoie les trois axes dans un `SteamiVector` (`a.x`, `a.y` et `a.z`), et `x()`, `y()`, `z()` un seul axe. Carte posée à plat, écran vers le haut, z vaut environ −1 g et la rotation reste proche de 0.

`begin()` règle l'accéléromètre sur ±8 g, sinon une secousse de plus de 2 g ne serait jamais vue. `strength()` est la norme des trois axes, environ 1 g au repos ; `isShaken()` vaut `true` quand elle dépasse 2 g, et `isShaken(3.0)` change ce seuil. `SteamiAccelerometer` applique aussi la calibration `ca` de la zone de configuration du DAPLink, si elle existe (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)). Si le capteur ne répond pas, les lectures renvoient `NAN` (affiché `nan`), et `isShaken()` renvoie `false`.
