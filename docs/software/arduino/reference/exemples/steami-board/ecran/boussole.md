---
title: "Exemple ScreenCompass : boussole à l'écran"
sidebar_position: 10
sidebar_label: "Boussole à l'écran"
description: 'Exemple ScreenCompass de la bibliothèque STeaMi : dessiner une rose des vents qui tourne avec le cap mesuré par le magnétomètre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenCompass : boussole à l'écran

Exemple **ScreenCompass** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : dessiner une rose des vents qui montre le nord, d'après le cap mesuré par le magnétomètre.

## Ce qu'on observe

Une rose des vents remplit l'écran : deux cercles gris foncé, huit graduations et les lettres `N`, en blanc, `E`, `S` et `W`, en gris. Une aiguille la traverse : sa moitié nord, en gris clair, pointe vers `N`, l'autre moitié est gris foncé. Toute la rose tourne pour que `N` et l'aiguille montrent le nord, et les lettres restent droites. Tenir la carte à plat, écran vers le haut, puis la tourner lentement : la rose tourne dans l'autre sens, et `N` garde la direction du nord. Quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, `N` est en haut ; quand il pointe vers l'est, `N` est à gauche. Sur une V1a ou une V1b, la même rose s'affiche en niveaux de gris sur l'écran de 128 pixels.

La console ne reçoit que les lignes de la bibliothèque. Si le magnétomètre ne répond pas, elle reçoit le message `E10` de `SteamiCompass`, et l'écran affiche la rose avec `N` en haut, sans aiguille.

![Écran rond d'une V1c pendant l'exemple ScreenCompass : une rose des vents à deux cercles et huit graduations, N en blanc à gauche, E en haut, S à droite et W en bas ; la moitié claire de l'aiguille pointe vers N, l'autre moitié, grise, vers S](/img/software/arduino/steami-board-screen-compass.webp)

Sur la capture, le haut de l'écran pointe vers l'est : `N` est à gauche.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenCompass/ScreenCompass.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenCompass" />

## Comment ça marche

Le widget est décrit dans [Boussole](../../../../explorer/ecran/widgets/boussole.md). `compass.heading()` donne le cap de la carte, comme dans l'exemple [Compass](../mouvement/boussole.md) : la direction vers laquelle pointe le haut de l'écran, en degrés comptés depuis le nord magnétique, dans le sens des aiguilles d'une montre. `compass(cap)` dessine la rose tournée de ce cap, arrondi au degré, dans l'autre sens : à 90°, le nord est à gauche. `NAN`, que `heading()` renvoie quand le capteur manque, dessine la rose à 0°, sans aiguille. Un second argument facultatif change la couleur de la moitié nord de l'aiguille, gris clair (`STEAMI_LIGHT`) par défaut. La boucle refait l'image toutes les 50 ms, plus le temps de `show()` : l'aiguille suit la carte sans à-coups.

Le cap n'est juste qu'avec un magnétomètre calibré : sinon, le champ propre de la carte s'ajoute au champ terrestre et fausse la direction. Cet exemple ne lit pas le bouton MENU et ne calibre rien : il applique seulement la calibration `cm` de la zone de configuration de la carte, quand elle existe (voir [Calibrations](../../../../explorer/avance/carte/index.md#calibrations)). La calibration faite avec MENU dans l'exemple [Compass](../mouvement/boussole.md) reste en mémoire vive : elle se perd au redémarrage, donc aussi quand un autre programme est téléversé. Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux.

## En MicroPython

Le même exemple s'appelle [Boussole à l'écran](../../../../../micropython/reference/exemples/steami-board/ecran/boussole.md) en MicroPython.
