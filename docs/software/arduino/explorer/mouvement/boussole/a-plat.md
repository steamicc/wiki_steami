---
title: Le cap, carte à plat
sidebar_position: 1
description: "La direction du nord, la carte posée ou tenue à l'horizontale."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le cap, carte à plat

![Une grande boussole posée à plat ; un personnage part dans la direction de l'aiguille rouge](/img/software/explorer/boussole-a-plat-banniere.webp)

Ce croquis écrit dans le moniteur série, deux fois par seconde, le cap de la carte et la direction la plus proche, par exemple `Cap : 90 deg (E)`.

```cpp file=.external/arduino-steami-sample/examples/boussole/cap/cap.ino

```

<EssayerExemple id="boussole/cap" source="sample" />

## Essayer

[![La carte à plat vue de dessus, dans quatre positions : cap 0° N quand le bord de la prise USB pointe vers le nord, 90° E vers l'est, 180° S vers le sud, 270° W vers l'ouest](/img/diagrams/boussole-a-plat.svg)](pathname:///img/diagrams/boussole-a-plat.svg)

1. Téléverser le croquis : le moniteur série affiche le cap deux fois par seconde. Il est faux tant que la boussole n'est pas calibrée, sauf si une calibration `cm` est enregistrée sur la carte (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)).
2. Appuyer sur MENU. Le moniteur série affiche `Calibration : tourner la carte dans tous les sens pendant 12 s` : tourner lentement la carte [dans tous les sens](#calibration), jusqu'à `Calibration terminée`. S'il affiche `Calibration ratée : recommencer, en tournant la carte dans tous les sens`, recommencer.
3. Reposer la carte à plat, écran vers le haut, et la tourner jusqu'à lire un cap proche de 0, direction `N` : le bord qui porte, au dos, le connecteur USB pointe vers le nord.
4. La tourner d'un quart de tour dans le sens des aiguilles d'une montre : le moniteur série affiche environ `Cap : 90 deg (E)`. Continuer vers le sud (180), puis vers l'ouest (270).

## Comment ça marche

Le programme ne s'endort pas une demi-seconde entre deux affichages : il lit les boutons toutes les 5 ms environ, si bien que la calibration commence dès l'appui. D'après le code de la bibliothèque, une tape brève sur MENU ne serait pas perdue avec une boucle plus lente : la lecture suivante la retrouve (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)). Pour la même raison, un appui sur MENU pendant la calibration est gardé : à la fin, le programme lance une seconde calibration de 12 secondes.

`SteamiCompass` donne le cap de la carte tenue à plat, écran vers le haut :

- `heading()` renvoie un angle en degrés, compté dans le sens des aiguilles d'une montre à partir du nord, de 0 à moins de 360 (jamais 360). Il vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest.
- `direction()` renvoie la direction la plus proche parmi huit : `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"` ou `"NW"`. Chacune couvre 45° centrés sur elle : `"N"` va de 337,5° à 22,5°, `"NE"` de 22,5° à 67,5°, etc. `heading()` et `direction()` font chacune leur propre mesure : près de la limite entre deux secteurs, la direction affichée peut ne pas correspondre au cap affiché juste avant (par exemple 22° avec `NE`).

Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Pour une carte tenue inclinée, utiliser `headingTiltCompensated()` (voir [Le cap, carte inclinée](/docs/software/arduino/explorer/mouvement/boussole/inclinee)). Si le capteur ne répond pas, `heading()` renvoie `NAN` et `direction()` un texte vide (`""`).

## Calibration

Le magnétomètre mesure aussi le champ magnétique de la carte elle-même, plus fort que celui de la Terre : sans calibration, une V1c a lu 176 µT au total, champ terrestre compris, alors que le champ terrestre seul vaut 25 à 65 µT. Sans calibration, le cap est donc faux. Pour calibrer, tourner lentement la carte dans tous les sens pendant 12 secondes, par exemple avec ces trois tours :

[![Trois tours lents pendant les 12 secondes de la calibration : un tour à plat, un tour tête en bas, un tour sur le côté](/img/diagrams/boussole-calibration.svg)](pathname:///img/diagrams/boussole-calibration.svg)

Deux façons de calibrer :

- `boussole.calibrate(12)` mesure pendant 12 secondes. La calibration reste en mémoire vive, n'est pas enregistrée et se perd au redémarrage, à chaque Reset et à chaque téléversement. Le programme ci-dessus et l'exemple [**STeaMi → STEAMI_BOARD → Compass**](/docs/software/arduino/reference/exemples/steami-board/mouvement/boussole) la lancent par un appui sur MENU.
- une calibration `cm` enregistrée dans la zone de configuration du DAPLink est appliquée automatiquement au démarrage (voir [Calibrations](/docs/software/arduino/explorer/avance/carte#calibrations)). `calibrate(12, true)` enregistre une telle calibration (voir [Enregistrer la calibration](#enregistrer-la-calibration)).

Sur une V1c calibrée avec l'exemple Compass, le cap lu face au nord était proche de 359° (`N`) et face à l'est d'environ 70° (`E`) : la boussole indique une direction, pas un cap précis au degré. Les objets métalliques, les aimants et les câbles proches faussent aussi la mesure.

## Enregistrer la calibration

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → CompassCalibration** dans l'Arduino IDE, **modifie la carte** : un appui sur A calibre la boussole pendant 12 secondes, puis écrit la calibration dans la zone de configuration du DAPLink ; un appui sur B calibre sans rien écrire. Le cap s'affiche chaque seconde. Ses messages sont en anglais.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/CompassCalibration/CompassCalibration.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](/docs/software/arduino/reference/exemples/steami-board/mouvement/calibration-boussole), qui le présente en détail.

`calibrate(12, true)` fait la même mesure que `calibrate(12)`, puis l'enregistre sous la clé `cm` : après un redémarrage, `SteamiCompass` et `SteamiMagnetometer` l'appliquent d'eux-mêmes, sans nouvelle calibration. La zone est relue d'abord, et ses autres réglages (nom de la carte, révision, autres calibrations) sont gardés. `calibrate()` renvoie `true` quand la mesure a réussi, chaque axe assez tourné, avec ou sans `true` en second argument ; avec `true`, il faut aussi que l'écriture dans la zone de configuration ait réussi. Il renvoie `false` pour un axe pas assez tourné, pour `calibrate(0)`, quand le capteur ne répond pas ou qu'une lecture échoue, et, avec `true`, sans zone de configuration, avec une zone illisible ou quand l'écriture échoue. Rien n'est écrit quand un axe n'a pas été assez tourné. Les précautions de cet enregistrement sont décrites dans [Zone de configuration](/docs/software/arduino/explorer/fichiers/configuration#modifier-la-configuration).

## Nord géographique

Le cap est mesuré par rapport au nord magnétique. `boussole.setDeclination(2.0)` ajoute la déclinaison magnétique du lieu, en degrés, positive vers l'est, pour viser le nord géographique ; elle ne dépasse pas quelques degrés en France métropolitaine. Cet appel peut se faire avant `begin()`.
