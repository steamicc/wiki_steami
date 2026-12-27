---
title: 'Exemple Magnetometer : magnétomètre'
sidebar_position: 5
sidebar_label: 'Magnétomètre'
description: 'Exemple Magnetometer de la bibliothèque Arduino STeaMi : lire le champ magnétique sur trois axes et le calibrer avec le bouton MENU.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Magnetometer : magnétomètre

Exemple **Magnetometer** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire le champ magnétique mesuré sur les trois axes et son intensité, et calibrer le capteur en appuyant sur MENU pour retirer le champ propre de la carte.

## Ce qu'on observe

La console écrit `Magnetometer: LIS2MDL. Press MENU to calibrate (12 s).`, puis deux fois par seconde le champ magnétique sur les trois axes et son intensité, par exemple `x=12.3 y=-40.1 z=-55.6 uT, strength 69.6`. Avant calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre (25 à 65 µT).

[![Appuyer sur MENU et tourner la carte dans tous les sens pendant 12 secondes. L'intensité vaut ensuite 25 à 65 µT, et augmente beaucoup près d'un aimant.](/img/diagrams/exemple-magnetometre.svg)](pathname:///img/diagrams/exemple-magnetometre.svg)

Après un appui sur MENU, la console écrit `Calibrating: turn the board in every direction...` : tourner lentement la carte dans tous les sens pendant 12 secondes, jusqu'à `Calibration done.`. Si un axe n'a pas été assez tourné, elle écrit à la place `An axis was not turned enough: press MENU to try again.`. Loin des aimants et des objets métalliques, l'intensité vaut ensuite environ 25 à 65 µT ; elle change quand un aimant ou un objet en acier s'approche.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Magnetometer/Magnetometer.ino

```

<EssayerExemple id="STEAMI_BOARD/Magnetometer" />

## Comment ça marche

`SteamiMagnetometer` utilise le [LIS2MDL](/docs/hardware/main-components/sensors/lis2mdl), présent sur les trois releases. `read()` convertit les valeurs brutes du capteur en microteslas (0,15 µT par unité) et retire le décalage dû au champ propre de la carte ; `strength()` refait une mesure et en calcule la norme.

Ce champ propre tourne avec la carte, alors que le champ terrestre garde sa direction. Pendant `calibrate(12)`, la classe fait 600 mesures, séparées par une pause de 20 ms, et retient le minimum et le maximum de chaque axe : leur milieu est le décalage dû à la carte. Pendant la calibration, un peu plus de 12 secondes, le programme est bloqué : il n'écrit rien et ne lit pas les boutons (l'interruption de MENU, elle, garde un appui fait pendant ce temps). La calibration reste en mémoire vive et se perd au redémarrage ; une calibration `cm` enregistrée dans la zone de configuration est, elle, appliquée par `begin()` (voir [Calibrations](../../../../explorer/avance/carte/index.md#calibrations)).

La boucle ne s'endort pas une demi-seconde : elle lit le bouton toutes les 5 ms environ et n'écrit une ligne que si 500 ms se sont écoulées depuis la précédente, d'après `millis()`. La calibration commence donc dès l'appui sur MENU. Avec un `delay(500)`, l'appui ne serait pas perdu, car l'interruption de MENU le garde jusqu'à la lecture suivante (voir [Les appuis brefs entre deux appels](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)), mais la calibration commencerait jusqu'à une demi-seconde plus tard. Un appui sur MENU fait pendant la calibration est gardé de la même façon : à la fin, la boucle le trouve et lance une seconde calibration de 12 secondes.

## En MicroPython

Le même exemple s'appelle [Magnétomètre](../../../../../micropython/reference/exemples/steami-board/mouvement/magnetometre.md) dans la couche `steami` de MicroPython : `Magnetometer` à la place de `SteamiMagnetometer`, `ticks_ms()` et `ticks_diff()` à la place de `millis()`, les mêmes messages dans la console, sauf la première ligne (`Magnetometer: LIS2MDL - press MENU to calibrate (12 s).`).
