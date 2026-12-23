---
title: Avec le pilote LIS2MDL
sidebar_position: 6
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Avec le pilote LIS2MDL

Ce croquis lit le magnétomètre directement avec `SteamiLIS2MDL`, sans passer par `SteamiCompass`, et écrit le cap deux fois par seconde.

Composant LIS2MDL, présent sur toutes les releases. Pilote : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/boussole/driver-lis2mdl/driver-lis2mdl.ino

```

<EssayerExemple id="boussole/driver-lis2mdl" source="sample" />

Le cap vaut 0° quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et augmente dans le sens des aiguilles d'une montre : 90° à l'est, 180° au sud, 270° à l'ouest, jamais 360°. `directionLabel()` renvoie l'une des huit directions (`N`, `NE`, `E`…), chacune centrée sur sa valeur : `N` va de 337,5° à 22,5°.

Le cap n'est fiable qu'après une calibration et loin des objets métalliques : sans calibration, le capteur mesure aussi le champ magnétique de la carte elle-même. L'exemple **STeaMi → LIS2MDL → MagneticCalibration** montre comment calibrer la boussole. `headingWithTiltCompensation(Vec3f{ax, ay, az})` corrige l'inclinaison avec l'accélération de l'ISM330DL, en g. Il suit la même convention que `headingFlatOnly()` et lui est égal carte à plat. Il demande `calibrateMinmax3d()`, pas `calibrateMinmax2d()`. `SteamiCompass::headingTiltCompensated()` fait ce calcul avec l'accéléromètre de la carte (voir [Le cap, carte inclinée](/docs/software/arduino/explorer/mouvement/boussole/inclinee)).

La classe `SteamiCompass` calcule le même cap, avec `headingFlatOnly()` du pilote partagé, et lui applique d'elle-même la calibration `cm` de la zone de configuration du DAPLink. Un pilote créé dans le programme, comme ci-dessus, ne reçoit pas cette calibration.

Exemples à essayer sur la carte : [Exemples LIS2MDL](/docs/software/arduino/reference/exemples/lis2mdl).
