---
title: "Proximité"
sidebar_position: 2
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Proximité

<!-- ORIGINE steami-board.md#proximity : Proximity -->
**Ce qu'on observe** : `Proximity sensor: VL53L1X`, puis cinq fois par seconde la proximité, de 0 à 254, par exemple `proximity 180 near`. La valeur augmente quand la main s'approche du capteur ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `proximity 0`.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Proximity/Proximity.ino

```

**Comment ça marche** : `SteamiProximity` utilise le même VL53L1X que `SteamiDistance`, avec le même driver partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, comme pour `SteamiDistance`, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

`isNear()` refait une mesure et vaut `true` sous 100 mm ; `isNear(50)` change ce seuil. Voir aussi [Mesurer la proximité](../../../capteurs/distance.md#mesurer-la-proximité).

<EssayerExemple id="STEAMI_BOARD/Proximity" />
