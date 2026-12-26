---
title: Le champ magnétique
sidebar_position: 3
description: 'Les trois composantes du champ, en microteslas.'
---

<!-- cspell:ignore activites projets -->

# Le champ magnétique

![Des lignes en pointillés entourent un barreau aimanté ; un personnage en approche une boussole](/img/software/explorer/boussole-champ-magnetique-banniere.webp)

Ce programme écrit dans la console, deux fois par seconde, le champ magnétique mesuré sur les trois axes et son intensité.

```python file=.external/micropython-steami-lib/lib/steami/examples/magnetometer.py

```

## Essayer

[![Trois situations : carte immobile, l'intensité vaut de 25 à 65 µT ; carte tournée, x et y changent mais pas l'intensité ; aimant proche, l'intensité est bien plus grande](/img/diagrams/boussole-champ-magnetique.svg)](pathname:///img/diagrams/boussole-champ-magnetique.svg)

1. Poser la carte loin des aimants et du métal : la console affiche deux fois par seconde une ligne comme `x=12.3 y=-4.5 z=30.1 uT, strength 33.0`.
2. Appuyer sur MENU et tourner lentement la carte [dans tous les sens](/docs/software/micropython/explorer/mouvement/boussole/a-plat#calibration) pendant 12 secondes, jusqu'à `Calibration done.` : `strength` vaut ensuite environ 25 à 65.
3. Tourner la carte sur la table : `x` et `y` changent, `strength` reste à peu près la même.
4. Approcher un aimant de la carte : `strength` monte. L'éloigner : elle redescend.

## Comment ça marche

`Magnetometer` donne le champ magnétique sur les trois axes, en microteslas (µT), et `strength()` son intensité. Avant toute calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre. Après une calibration (`cm` dans la zone de configuration, ou `calibrate()` comme pour la boussole), ce décalage est retiré : loin des aimants et du métal, `strength()` vaut alors environ 25 à 65 µT. `Magnetometer` et `Compass` partagent le même LIS2MDL : une calibration faite par l'une sert à l'autre. Comme la boussole, l'exemple [`magnetometer.py`](/docs/software/micropython/reference/exemples/steami-board/mouvement/magnetometre) se calibre par un appui sur MENU, avec les mêmes messages en anglais ; la calibration reste en mémoire vive et se perd au redémarrage. Au démarrage, il affiche `Magnetometer:` suivi du nom de la puce, ou `No magnetometer:` suivi de la cause. Si le capteur ne répond pas, les lectures renvoient `nan`, et `calibrate()` ne fait rien et renvoie `False`.
