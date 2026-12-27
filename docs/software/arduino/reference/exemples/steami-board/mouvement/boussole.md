---
title: 'Exemple Compass : boussole'
sidebar_position: 6
sidebar_label: 'Boussole'
description: 'Exemple Compass de la bibliothèque Arduino STeaMi : écrire le cap de la carte en degrés et sa direction (N, NE, E…), avec calibration par le bouton MENU.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Compass : boussole

Exemple **Compass** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire le cap de la carte en degrés et la direction la plus proche, et permettre de calibrer la boussole avec MENU.

## Ce qu'on observe

La console écrit `Compass ready. Press MENU to calibrate (12 s).`, puis deux fois par seconde le cap de la carte, en degrés, suivi de la direction la plus proche, par exemple `273 deg W`. Tenir la carte à plat, écran vers le haut : le cap vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et 90 vers l'est. Sans calibration, le cap est faux : appuyer sur MENU et tourner la carte dans tous les sens pendant 12 secondes, comme pour [Magnetometer](./magnetometre.md).

[![Carte à plat, vue de dessus. Haut de l'écran vers le nord : 0 deg N. Vers l'est : 90 deg E. Vers l'ouest : 273 deg W.](/img/diagrams/exemple-boussole.svg)](pathname:///img/diagrams/exemple-boussole.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Compass/Compass.ino

```

<EssayerExemple id="STEAMI_BOARD/Compass" />

## Comment ça marche

`SteamiCompass` utilise le même LIS2MDL que `SteamiMagnetometer`. `heading()` calcule l'angle du champ magnétique dans le plan de la carte, avec la calibration : les décalages, comme pour le magnétomètre, et aussi une échelle par axe. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Il est compté à partir du nord magnétique, dans le sens des aiguilles d'une montre.

`direction()` refait une mesure et renvoie l'un des huit secteurs de 45° (`N`, `NE`, `E`…) : près d'une limite entre deux secteurs, la direction peut ne pas correspondre au cap écrit juste avant. L'exemple arrondit le cap au degré, puis le ramène sous 360 : 359,6 s'écrit 0. Si le capteur ne répond pas, `heading()` renvoie `NAN` et l'exemple écrit `no heading`. La précision obtenue sur une V1c et la déclinaison magnétique sont décrites dans [Boussole](../../../../explorer/mouvement/boussole/index.md).

Comme dans [Magnetometer](./magnetometre.md), la boucle lit le bouton toutes les 5 ms environ et n'écrit le cap que si 500 ms se sont écoulées depuis la ligne précédente : la calibration commence dès l'appui sur MENU. D'après le code de la bibliothèque, une tape brève faite entre deux lectures est retrouvée à la lecture suivante (voir [Les appuis brefs entre deux appels](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)).

## En MicroPython

Le même exemple s'appelle [Boussole](../../../../../micropython/reference/exemples/steami-board/mouvement/boussole.md) dans la couche `steami` de MicroPython : `Compass` à la place de `SteamiCompass`, `nan` à la place de `NAN`, les mêmes lignes dans la console.
