---
title: Le cap, carte à plat
sidebar_position: 1
description: "La direction du nord, la carte posée ou tenue à l'horizontale."
---

<!-- cspell:ignore activites projets -->

# Le cap, carte à plat

![Une grande boussole posée à plat ; un personnage part dans la direction de l'aiguille rouge](/img/software/explorer/boussole-a-plat-banniere.webp)

Ce programme écrit dans la console, deux fois par seconde, le cap de la carte et la direction la plus proche.

```python file=.external/micropython-steami-lib/lib/steami/examples/compass.py

```

## Essayer

[![La carte à plat vue de dessus, dans quatre positions : cap 0° N quand le bord de la prise USB pointe vers le nord, 90° E vers l'est, 180° S vers le sud, 270° W vers l'ouest](/img/diagrams/boussole-a-plat.svg)](pathname:///img/diagrams/boussole-a-plat.svg)

1. Lancer le programme : la console affiche `Compass ready. Press MENU to calibrate (12 s).`, puis le cap deux fois par seconde.
2. Appuyer sur MENU. La console affiche `Calibrating: turn the board in every direction...` : pendant 12 secondes, tourner lentement la carte [dans tous les sens](#calibration), jusqu'à `Calibration done.`. Si elle affiche `An axis was not turned enough: press MENU to try again.`, recommencer.
3. Reposer la carte à plat, écran vers le haut, et la tourner jusqu'à lire un cap proche de 0, direction `N` : le bord qui porte, au dos, le connecteur USB pointe vers le nord.
4. La tourner d'un quart de tour dans le sens des aiguilles d'une montre : la console affiche environ `90 deg E`. Continuer vers le sud (180), puis vers l'ouest (270).

## Comment ça marche

Si le capteur ne répond pas, la console affiche au démarrage `No compass:` suivi de la cause ; quand une mesure échoue, elle affiche `no heading`. Un appui bref sur MENU, fait entre deux mesures, est pris en compte à la mesure suivante. Sans appui, la calibration enregistrée dans la carte, s'il y en a une, reste appliquée.

`Compass` donne le cap de la carte tenue à plat, écran vers le haut :

- `heading()` renvoie un angle en degrés, compté dans le sens des aiguilles d'une montre à partir du nord, de 0 à moins de 360. Il vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest.
- `direction()` renvoie la direction la plus proche parmi huit : `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"` ou `"NW"`. Chacune couvre 45° centrés sur elle : `"N"` va de 337,5° à 22,5°, `"NE"` de 22,5° à 67,5°, etc. `direction()` fait sa propre mesure : près de la limite entre deux secteurs, la direction affichée peut ne pas correspondre au cap affiché juste avant.

Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Pour une carte tenue inclinée, utiliser `heading_tilt_compensated()` (voir [Le cap, carte inclinée](/docs/software/micropython/explorer/mouvement/boussole/inclinee)). Si le capteur ne répond pas, `heading()` renvoie `nan` et `direction()` un texte vide (`""`).

## Calibration

Le magnétomètre mesure aussi le champ magnétique de la carte elle-même, souvent plus fort que celui de la Terre (25 à 65 µT) : sans calibration, le cap est faux. Pour calibrer, tourner lentement la carte dans tous les sens pendant 12 secondes, par exemple avec ces trois tours :

[![Trois tours lents pendant les 12 secondes de la calibration : un tour à plat, un tour tête en bas, un tour sur le côté](/img/diagrams/boussole-calibration.svg)](pathname:///img/diagrams/boussole-calibration.svg)

Deux façons de calibrer :

- `boussole.calibrate(12)` mesure pendant 12 secondes, lancée par un appui sur MENU dans le programme ci-dessus. Cette calibration reste en mémoire vive : elle n'est pas enregistrée et se perd au redémarrage du programme. `calibrate(0)` ne fait rien. L'exemple [`compass.py`](/docs/software/micropython/reference/exemples/steami-board/mouvement/boussole) la lance par un appui sur MENU.
- une calibration `cm` enregistrée dans la zone de configuration du DAPLink est appliquée d'elle-même au premier usage (voir [Calibration](/docs/software/micropython/reference/capteurs#calibration)). Sur une carte qui en a une, ne calibrer qu'au besoin : `calibrate()` la remplace jusqu'au redémarrage. `calibrate(12, save=True)` enregistre une telle calibration (voir [Enregistrer la calibration](#enregistrer-la-calibration)).

Les objets métalliques, les aimants et les câbles proches faussent aussi la mesure : la boussole indique une direction, pas un cap précis au degré.

## Enregistrer la calibration

Cet exemple de la bibliothèque **modifie la carte** : après un appui sur A, il calibre la boussole pendant 12 secondes, puis écrit la calibration dans la zone de configuration du DAPLink, avant d'afficher le cap deux fois par seconde.

```python file=.external/micropython-steami-lib/lib/steami/examples/compass_calibration.py confirm="Écrit la calibration de la boussole (clé cm) dans la zone de configuration du DAPLink ; les autres réglages de la zone sont gardés"

```

`calibrate(12, save=True)` fait la même mesure que `calibrate(12)`, puis l'enregistre sous la clé `cm` : après un redémarrage, `Compass` et `Magnetometer` l'appliquent d'eux-mêmes, sans nouvelle calibration. La zone est relue d'abord, et ses autres réglages (nom de la carte, révision, autres calibrations) sont gardés. `calibrate()` renvoie `True` quand la mesure a réussi, chaque axe assez tourné, avec ou sans `save=True` ; avec `save=True`, il faut aussi que l'écriture dans la zone de configuration ait réussi. Il renvoie `False` pour un axe pas assez tourné, pour `calibrate(0)`, quand le capteur ne répond pas ou qu'une lecture échoue, et, avec `save=True`, sans zone de configuration, avec une zone illisible ou quand l'écriture échoue. Rien n'est écrit quand un axe n'a pas été assez tourné. Les précautions de cet enregistrement sont décrites dans [Les précautions des exemples](/docs/software/micropython/reference/exemples/steami-config/ecriture#les-précautions-des-exemples). L'exemple est présenté dans [Exemples STEAMI](/docs/software/micropython/reference/exemples/steami-board/mouvement/calibration-boussole).

## Nord géographique

Le cap est mesuré par rapport au nord magnétique. `boussole.set_declination(2.0)` ajoute la déclinaison magnétique du lieu, en degrés, positive vers l'est, pour viser le nord géographique ; elle ne dépasse pas quelques degrés en France métropolitaine. Cet appel peut se faire avant `begin()`.
