---
title: "Accéléromètre"
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Accéléromètre

<!-- ORIGINE steami-board.md#accelerometer : Accelerometer -->
**Ce qu'on observe** : `Accelerometer: ISM330DL`, puis cinq fois par seconde l'accélération sur les trois axes et sa norme, par exemple `x=0.01 y=-0.02 z=-1.00 g, strength 1.00`. Carte posée à plat, écran vers le haut, z vaut environ −1 g ; en penchant la carte, cette valeur passe sur x ou y, mais la norme reste proche de 1 g. Une secousse franche ajoute `SHAKEN` en fin de ligne.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Accelerometer/Accelerometer.ino

```

**Comment ça marche** : `SteamiAccelerometer` utilise l'[ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc), présent sur les trois releases. Un accéléromètre mesure aussi la pesanteur : au repos, il ne mesure qu'elle, 1 g, dans la direction du sol. C'est ce qui permet de connaître l'inclinaison de la carte.

`begin()` règle le capteur sur ±8 g, à 104 mesures par seconde. Sur la plage de ±2 g que le driver choisit seul, chaque axe plafonnerait à 2 g et une forte secousse serait en grande partie masquée : ±8 g laisse la place de la mesurer. `read()` renvoie les trois axes dans un `SteamiVector`, avec la calibration `ca` de la zone de configuration si elle existe. `strength()` refait une mesure et en calcule la norme, `√(x² + y² + z²)` ; `isShaken()` en refait une troisième et vaut `true` au-dessus de 2 g. `SHAKEN` peut donc apparaître sur une ligne dont la norme affichée est inférieure à 2. Voir aussi [Mouvement](../../../capteurs/mouvement.md).

<EssayerExemple id="STEAMI_BOARD/Accelerometer" />
