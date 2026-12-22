---
title: Afficher une boussole
sidebar_position: 5
sidebar_label: Boussole
description: "Dessiner une rose des vents qui suit le nord, sur l'écran de la carte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Afficher une boussole

Ce croquis dessine une rose des vents qui tourne avec la carte.

```cpp file=.external/arduino-steami-sample/examples/ecran/boussole/boussole.ino

```

<EssayerExemple id="ecran/boussole" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : une rose des vents à deux cercles, N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/arduino/jumelles/ecran-boussole-v1c.webp)

</Release>
</ReleaseTabs>

`compass(cap)` dessine une rose des vents qui remplit l'écran : deux cercles, huit graduations, les lettres `N`, en blanc, `E`, `S` et `W`, en gris, et une aiguille. Le cap est la direction vers laquelle pointe le haut de l'écran, en degrés comptés depuis le nord dans le sens des aiguilles d'une montre, comme le donne `heading()` de `SteamiCompass` (voir [Boussole](../../mouvement/boussole/index.md)). Toute la rose tourne pour que `N` et l'aiguille montrent le nord, et les lettres restent droites : à un cap de 90°, le haut de l'écran vers l'est, `N` est à gauche. `NAN`, que `heading()` renvoie quand le capteur manque, dessine la rose sans aiguille. Un second argument change la couleur de la moitié nord de l'aiguille.

Le cap n'est juste qu'avec un magnétomètre calibré et une carte tenue à plat (voir [Calibrations](../../avance/carte/index.md#calibrations)) : dans le programme, un appui sur MENU lance une calibration de 12 secondes, pendant lesquelles tourner la carte dans tous les sens. Le programme relit le bouton à chaque image, sans longue pause. Exemple à essayer : [ScreenCompass](../../../reference/exemples/steami-board/ecran/boussole.md).
