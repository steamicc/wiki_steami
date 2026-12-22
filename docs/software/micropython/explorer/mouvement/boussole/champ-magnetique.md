---
title: Le champ magnétique
sidebar_position: 3
description: 'Les trois composantes du champ, en microteslas.'
---

<!-- cspell:ignore activites projets -->

# Le champ magnétique

Ce programme écrit dans la console, deux fois par seconde, le champ magnétique mesuré sur les trois axes et son intensité. Approcher un aimant de la carte fait monter l'intensité.

```python file=.external/micropython-steami-lib/lib/steami/examples/magnetometer.py

```

`Magnetometer` donne le champ magnétique sur les trois axes, en microteslas (µT), et `strength()` son intensité. L'exemple les affiche deux fois par seconde, par exemple `x=12.3 y=-4.5 z=30.1 uT, strength 33.0`. Avant toute calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre. Après une calibration (`cm` dans la zone de configuration, ou `calibrate()` comme pour la boussole), ce décalage est retiré : loin des aimants et du métal, `strength()` vaut alors environ 25 à 65 µT. `Magnetometer` et `Compass` partagent le même LIS2MDL : une calibration faite par l'une sert à l'autre. Comme la boussole, l'exemple [`magnetometer.py`](/docs/software/micropython/reference/exemples/steami-board/mouvement/magnetometre) se calibre par un appui sur MENU, pendant 12 secondes, avec les mêmes messages en anglais (`Calibrating: turn the board in every direction...`, `Calibration done.`) ; la calibration reste en mémoire vive et se perd au redémarrage. Au démarrage, il affiche `Magnetometer:` suivi du nom de la puce, ou `No magnetometer:` suivi de la cause. Si le capteur ne répond pas, les lectures renvoient `nan`, et `calibrate()` ne fait rien et renvoie `False`.
