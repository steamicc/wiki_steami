---
title: 'Exemple compass_calibration.py : calibration de la boussole'
sidebar_position: 7
sidebar_label: 'Calibration de la boussole'
description: 'Exemple compass_calibration.py de la couche steami de MicroPython : calibrer la boussole avec le bouton A et enregistrer la calibration dans la zone de configuration.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple compass_calibration.py : calibration de la boussole

Exemple `compass_calibration.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : calibrer la boussole après un appui sur A et enregistrer la calibration dans la zone de configuration, pour qu'elle reste juste après un redémarrage.

## Ce qu'on observe

La console écrit `Press A, then turn the board in every direction for 12 s.` Après un appui sur A, elle écrit `Calibrating...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite `Calibration saved: it is applied again after a reset.`, ou `Calibration not saved: turn the board more, or check the config zone.`, puis le cap deux fois par seconde, comme [compass](./boussole.md), par exemple `273 deg W`.

[![Appuyer sur A, tourner la carte dans tous les sens pendant 12 secondes : la calibration est enregistrée, puis le cap s'écrit deux fois par seconde.](/img/diagrams/exemple-calibration-boussole.svg)](pathname:///img/diagrams/exemple-calibration-boussole.svg)

Cet exemple **modifie la carte** : il écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). Les autres réglages de la zone sont gardés.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/compass_calibration.py confirm="Écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink ; les autres réglages de la zone sont gardés"

```

## Comment ça marche

`buttons.wait_for_press()` attend un appui et renvoie le nom du bouton : la boucle `while` attend donc un appui sur A, et ignore les autres boutons. `compass.calibrate(12, save=True)` fait la même calibration que `calibrate(12)` dans [compass](./boussole.md), puis l'enregistre dans la zone de configuration. Après un redémarrage, `Compass` et `Magnetometer` l'appliquent d'eux-mêmes, au premier usage : la boussole est juste sans nouvelle calibration.

La classe vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `False`, avec ou sans `save=True`, et rien n'est écrit. Avec `save=True`, il renvoie aussi `False` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](/docs/software/micropython/explorer/mouvement/boussole/a-plat#enregistrer-la-calibration) et [Calibrer la boussole](../../../../parcours/calibrer/boussole.md).

Si le capteur ne répond pas, l'exemple écrit `No compass: no answer` et s'arrête.

## En Arduino

Le même exemple s'appelle [CompassCalibration](../../../../../arduino/reference/exemples/steami-board/mouvement/calibration-boussole.md) dans la bibliothèque Arduino : `SteamiCompass` à la place de `Compass`. Le bouton B y calibre sans rien écrire, et la console écrit d'autres messages (`Press A to calibrate and save, B to calibrate without saving.`).
