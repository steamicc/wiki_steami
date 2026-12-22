---
title: Avec le pilote VL53L1X
sidebar_position: 5
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Avec le pilote VL53L1X

Ce croquis lit le capteur directement avec `SteamiVL53L1X`, sans passer par `SteamiDistance` ni `SteamiProximity`, et écrit chaque nouvelle distance dans le moniteur série.

Composant VL53L1X, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/distance/driver-vl53l1x/driver-vl53l1x.ino

```

<EssayerExemple id="distance/driver-vl53l1x" source="sample" />

Les exemples **STeaMi → VL53L1X** montrent aussi un compteur de passages (**ObjectCounter**) et un geste de la main devant le capteur qui allume ou éteint la LED (**GestureDetection**). Voir aussi [Une alarme de proximité](/docs/software/arduino/explorer/distance/alarme) et [Le radar de recul](/docs/software/arduino/projets/instruments/parking-sensor).

Exemples à essayer sur la carte : [Exemples VL53L1X](/docs/software/arduino/reference/exemples/vl53l1x).
