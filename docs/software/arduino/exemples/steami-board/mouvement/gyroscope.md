---
title: "Gyroscope"
sidebar_position: 4
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Gyroscope

<!-- ORIGINE steami-board.md#gyroscope : Gyroscope -->
**Ce qu'on observe** : `Gyroscope: ISM330DL`, puis cinq fois par seconde la vitesse de rotation autour des trois axes, par exemple `x=0.3 y=-0.2 z=0.1 dps`. Au repos, les valeurs restent proches de 0. En faisant tourner la carte posée à plat sur la table, z s'écarte de 0, puis revient près de 0 dès que la carte s'arrête.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Gyroscope/Gyroscope.ino

```

**Comment ça marche** : `SteamiGyroscope` utilise le même ISM330DLC que `SteamiAccelerometer`. Un gyroscope mesure une vitesse de rotation, en degrés par seconde (`dps`), et non un angle : une carte immobile, même penchée, donne des valeurs proches de 0. La classe garde le réglage du driver, ±250 degrés par seconde à 104 mesures par seconde : une rotation plus rapide dépasse la plage du capteur. Aucune calibration n'est appliquée au gyroscope : au repos, les valeurs ne sont pas exactement 0.

<EssayerExemple id="STEAMI_BOARD/Gyroscope" />
