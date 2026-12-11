---
title: "Distance"
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Distance

<!-- ORIGINE steami-board.md#distance : Distance -->
**Ce qu'on observe** : `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure à temps.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Distance/Distance.ino

```

**Comment ça marche** : `SteamiDistance` utilise le VL53L1X, présent sur les trois releases. `read()` appelle `distanceMm()` du driver (voir [le driver VL53L1X](../../vl53l1x.md#le-driver-en-bref)) et renvoie des millimètres, ou `-1` quand le capteur ne répond pas ou que l'attente du driver expire. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Les exemples de la page [VL53L1X](../../vl53l1x.md) vont plus loin avec ce capteur (alarme, radar de recul, compteur de passages).

<EssayerExemple id="STEAMI_BOARD/Distance" />
