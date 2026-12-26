---
title: Avec le pilote LIS2MDL
sidebar_position: 6
description: 'Tout ce que le composant sait faire, sans passer par la classe.'
---

<!-- cspell:ignore activites projets minmax -->

# Avec le pilote LIS2MDL

Le pilote LIS2MDL lit le magnétomètre directement, sans passer par `Compass` ni `Magnetometer`. Ce programme écrit deux fois par seconde le champ sur les trois axes, son intensité et la température du capteur.

Le programme de cette page vient des exemples de la bibliothèque (voir [Aller plus loin : les pilotes](/docs/software/micropython/reference/capteurs#aller-plus-loin--les-pilotes)).

```python file=.external/micropython-steami-lib/lib/lis2mdl/examples/basic_read.py

```

## Essayer

[![Le pilote lit le champ sur trois axes, X vers la droite, Y vers la prise USB, Z vers le dos de la carte ; sans calibration, ce champ additionne celui de la Terre et celui de la carte ; il en tire l'intensité, le cap et la direction](/img/diagrams/boussole-pilote.svg)](pathname:///img/diagrams/boussole-pilote.svg)

1. Poser la carte et lancer le programme : deux fois par seconde, la console affiche le champ sur `X`, `Y` et `Z`, son intensité `|B|` et la température `Temp` du capteur.
2. Tourner la carte sur la table : `X` et `Y` changent. `|B|` peut changer aussi, car le champ propre de la carte n'est pas retiré.
3. Approcher un aimant de la carte, puis l'éloigner : les valeurs changent nettement, puis reviennent.

## Comment ça marche

`magnetic_field_ut()` donne le champ en µT, sans retirer le champ propre de la carte. Pour un cap, le pilote offre `calibrate_minmax_3d()` (tourner la carte dans tous les sens pendant la mesure), puis `heading_flat_only()`, qui suit la même convention que `Compass.heading()` : 0° quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord. `direction_label(cap)` donne l'une des huit directions. `heading_with_tilt_compensation(lire_accel)` donne le même cap corrigé de l'inclinaison, avec une fonction qui renvoie l'accélération de l'ISM330DL en g ; il demande `calibrate_minmax_3d()`, pas `calibrate_minmax_2d()` (exemple [`tilt_compensated_heading.py`](/docs/software/micropython/reference/exemples/lis2mdl#tiltcompensatedheading)). Voir aussi [Le détecteur de métaux](/docs/software/micropython/projets/instruments/metal-detector) et, parmi les exemples du pilote, un capteur d'ouverture de porte avec un aimant ([`door_sensor.py`](/docs/software/micropython/reference/exemples/lis2mdl#doorsensor)).

Exemples à essayer sur la carte : [Exemples LIS2MDL](/docs/software/micropython/reference/exemples/lis2mdl).
