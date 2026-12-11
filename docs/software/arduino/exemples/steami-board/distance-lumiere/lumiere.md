---
title: "Lumière"
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Lumière

<!-- ORIGINE steami-board.md#light : Light -->
**Ce qu'on observe** : sur une V1a ou une V1b, `Light sensor: APDS-9960`, puis deux fois par seconde un nombre, par exemple `light 152`, qui augmente sous une lampe et diminue quand on masque le capteur.

Sur une V1c, la console écrit `[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)`, puis `No light sensor: not on this board`, et ensuite `light 0` deux fois par seconde.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Light/Light.ino

```

**Comment ça marche** : `SteamiLight` utilise l'[APDS-9960](/docs/hardware/main-components/sensors/apds9960) des V1a et V1b. `read()` renvoie le nombre brut de son canal « clair », une photodiode sans filtre de couleur : ce n'est pas une valeur en lux, mais il augmente avec la lumière reçue. Le premier `read()` met en marche la mesure de lumière et attend son premier résultat, une demi-seconde au plus.

Sur une V1c, `begin()` sait par la release que la fonction manque : il écrit le message `E20` sans chercher l'APDS-9960 sur le bus I²C. `read()` renvoie ensuite `0`, qu'on ne distingue pas de l'obscurité totale : pour les séparer, tester `isAvailable()`, ou `Steami.has(SteamiFunction::LIGHT)` (voir [Lumière, couleur et gestes](../../../capteurs/lumiere.md)).

<EssayerExemple id="STEAMI_BOARD/Light" />
