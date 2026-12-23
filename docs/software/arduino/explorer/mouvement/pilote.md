---
title: Avec le pilote ISM330DL
sidebar_position: 4
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Avec le pilote ISM330DL

Ce croquis lit le capteur directement avec `SteamiISM330DL`, sans passer par `SteamiAccelerometer`, et écrit l'accélération sur les trois axes cinq fois par seconde.

Composant ISM330DL, présent sur toutes les releases. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/mouvement/driver-ism330dl/driver-ism330dl.ino

```

<EssayerExemple id="mouvement/driver-ism330dl" source="sample" />

Carte posée à plat, écran vers le haut, l'axe z mesure environ −1 g (la pesanteur) et les axes x et y environ 0 g. `imu.gyroscopeDps(v)` donne de la même façon la vitesse de rotation en degrés par seconde.

Les méthodes de lecture de ce pilote remplissent une variable passée en paramètre et renvoient `true` si la lecture a réussi.

Ce pilote, créé dans le programme, ne reçoit pas la calibration `ca` de la zone de configuration (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)) : pour une accélération calibrée, utiliser `SteamiAccelerometer`.

Exemples à essayer sur la carte : [Exemples ISM330DL](/docs/software/arduino/reference/exemples/ism330dl).
