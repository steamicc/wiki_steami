---
title: 'Mouvement : accéléromètre et gyroscope'
sidebar_label: Mouvement
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';

import EssayerExemple from '@site/src/components/EssayerExemple';

# Mouvement : accéléromètre et gyroscope

Les croquis de cette page viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Téléverser** sous un croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/capteurs#avant-de-commencer) sur la page Capteurs.

<TOCInline toc={toc} />

## Lire l’accélération et la vitesse de rotation

```cpp file=.external/arduino-steami-sample/examples/mouvement/imu/imu.ino

```

<EssayerExemple id="mouvement/imu" source="sample" />

`SteamiAccelerometer` donne l'accélération en g, et `SteamiGyroscope` la vitesse de rotation autour de chaque axe, en degrés par seconde. `read()` renvoie les trois axes dans un `SteamiVector` (`a.x`, `a.y` et `a.z`), et `x()`, `y()`, `z()` un seul axe. Carte posée à plat, écran vers le haut, z vaut environ −1 g et la rotation reste proche de 0.

`begin()` règle l'accéléromètre sur ±8 g, sinon une secousse de plus de 2 g ne serait jamais vue. `strength()` est la norme des trois axes, environ 1 g au repos ; `isShaken()` vaut `true` quand elle dépasse 2 g, et `isShaken(3.0)` change ce seuil. `SteamiAccelerometer` applique aussi la calibration `ca` de la zone de configuration du DAPLink, si elle existe (voir [Calibrations](../carte#calibrations)). Si le capteur ne répond pas, les lectures renvoient `NAN` (affiché `nan`), et `isShaken()` renvoie `false`.

## Avec le driver ISM330DL

Composant ISM330DL, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/mouvement/driver-ism330dl/driver-ism330dl.ino

```

<EssayerExemple id="mouvement/driver-ism330dl" source="sample" />

Carte posée à plat, écran vers le haut, l'axe z mesure environ −1 g (la pesanteur) et les axes x et y environ 0 g. `imu.gyroscopeDps(v)` donne de la même façon la vitesse de rotation en degrés par seconde.

Les méthodes de lecture de ce driver remplissent une variable passée en paramètre et renvoient `true` si la lecture a réussi.

Ce driver, créé dans le programme, ne reçoit pas la calibration `ca` : pour une accélération calibrée, utiliser `SteamiAccelerometer`.

Exemples à essayer sur la carte : [Exemples ISM330DL](../exemples/ism330dl).
