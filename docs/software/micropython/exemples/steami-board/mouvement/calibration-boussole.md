---
title: "Calibration de la boussole"
sidebar_position: 7
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Calibration de la boussole

<!-- ORIGINE steami-board.md#compasscalibration : compass_calibration -->
**Ce qu'on observe** : `Press A, then turn the board in every direction for 12 s.` Après un appui sur A, la console écrit `Calibrating...` : tourner lentement la carte dans tous les sens pendant 12 secondes. Elle écrit ensuite `Calibration saved: it is applied again after a reset.`, ou `Calibration not saved: turn the board more, or check the config zone.`, puis le cap deux fois par seconde, comme [compass](./boussole.md), par exemple `273 deg W`.

Cet exemple **modifie la carte** : il écrit la calibration de la boussole dans la zone de configuration du DAPLink (clé `cm`). Les autres réglages de la zone sont gardés.

```python file=.external/micropython-steami-lib/lib/steami/examples/compass_calibration.py confirm="Écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink ; les autres réglages de la zone sont gardés"

```

**Comment ça marche** : `buttons.wait_for_press()` attend un appui et renvoie le nom du bouton : la boucle `while` attend donc un appui sur A, et ignore les autres boutons. `compass.calibrate(12, save=True)` fait la même calibration que `calibrate(12)` dans [compass](./boussole.md), puis l'enregistre dans la zone de configuration. Après un redémarrage, `Compass` et `Magnetometer` l'appliquent d'eux-mêmes, au premier usage : la boussole est juste sans nouvelle calibration.

La classe vérifie que chaque axe a assez varié pendant la mesure : sinon, `calibrate()` renvoie `False`, avec ou sans `save=True`, et rien n'est écrit. Avec `save=True`, il renvoie aussi `False` sans zone de configuration, quand la zone ne se lit pas ou quand l'écriture échoue. La zone est relue avant l'écriture, pour garder le nom de la carte, sa révision et les autres calibrations. Voir [Enregistrer la calibration](/docs/software/micropython/capteurs/boussole#enregistrer-la-calibration) et [Calibrer la boussole](/docs/software/micropython/stockage#calibrer-la-boussole).

Si le capteur ne répond pas, l'exemple écrit `No compass: no answer` et s'arrête.

L'exemple Arduino équivalent est [CompassCalibration](/docs/software/arduino/exemples/steami-board/mouvement/calibration-boussole) ; le bouton B y calibre sans rien écrire.
