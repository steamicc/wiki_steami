---
title: "Boussole"
sidebar_position: 6
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Boussole

<!-- ORIGINE steami-board.md#compass : compass -->
**Ce qu'on observe** : `Compass ready. Press MENU to calibrate (12 s).`, puis deux fois par seconde le cap de la carte, en degrés, suivi de la direction la plus proche, par exemple `273 deg W`. Tenir la carte à plat, écran vers le haut : le cap vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et 90 vers l'est. Sans calibration, le cap est faux : appuyer sur MENU et tourner la carte dans tous les sens pendant 12 secondes, comme pour [magnetometer](./magnetometre.md).

```python file=.external/micropython-steami-lib/lib/steami/examples/compass.py

```

**Comment ça marche** : `Compass` utilise le même LIS2MDL que `Magnetometer`. `heading()` calcule l'angle du champ magnétique dans le plan de la carte, avec la calibration : les décalages, comme pour le magnétomètre, et aussi une échelle par axe. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Il est compté à partir du nord magnétique, dans le sens des aiguilles d'une montre.

`direction()` refait une mesure et renvoie l'un des huit secteurs de 45° (`N`, `NE`, `E`…) : près d'une limite entre deux secteurs, la direction peut ne pas correspondre au cap écrit juste avant. L'exemple arrondit le cap au degré, puis le ramène sous 360 : 359,6 s'écrit 0. Si le capteur ne répond pas, `heading()` renvoie `nan` et l'exemple écrit `no heading`. La boucle lit le bouton et le temps comme dans [magnetometer](./magnetometre.md). La déclinaison magnétique et le cap d'une carte tenue inclinée sont décrits dans [Boussole](/docs/software/micropython/capteurs/boussole).

L'exemple Arduino équivalent est [Compass](/docs/software/arduino/exemples/steami-board/mouvement/boussole).
