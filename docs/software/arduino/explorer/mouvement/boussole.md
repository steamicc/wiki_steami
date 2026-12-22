---
title: 'Boussole : magnétomètre'
sidebar_label: Boussole
sidebar_position: 1
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Minmax -->

# Boussole : magnétomètre

Les croquis de cette page, sauf l'exemple **CompassCalibration**, viennent du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample), où chacun est compilé pour la STeaMi. Ils y sont republiés sous licence GPL-3.0. Le bouton **Essayer sur la carte** au-dessus du croquis envoie sur la carte le programme compilé. Chaque programme affiche ses mesures dans le moniteur série, à 115200 bauds.

Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](/docs/software/arduino/reference/capteurs#avant-de-commencer) sur la page Les capteurs : classes et composants.

<TOCInline toc={toc} />

## Carte tenue à plat

```cpp file=.external/arduino-steami-sample/examples/boussole/cap/cap.ino

```

<EssayerExemple id="boussole/cap" source="sample" />

Au démarrage, sauf si une calibration `cm` est enregistrée sur la carte (voir [Calibrations](../avance/carte.md#calibrations)), la boussole n'est pas calibrée et le cap affiché est faux : appuyer sur MENU, tourner lentement la carte dans tous les sens pendant les 12 secondes, puis la reposer à plat. Le programme ne s'endort pas une demi-seconde entre deux affichages : il lit les boutons toutes les 5 ms environ, si bien que la calibration commence dès l'appui. D'après le code de la bibliothèque, une tape brève sur MENU ne serait pas perdue avec une boucle plus lente : la lecture suivante la retrouve (voir [Les appuis brefs entre deux appels](../led-boutons/boutons.md#les-appuis-brefs-entre-deux-appels)). Pour la même raison, un appui sur MENU pendant la calibration est gardé : à la fin, le programme lance une seconde calibration de 12 secondes.

`SteamiCompass` donne le cap de la carte tenue à plat, écran vers le haut :

- `heading()` renvoie un angle en degrés, compté dans le sens des aiguilles d'une montre à partir du nord, de 0 à moins de 360 (jamais 360). Il vaut 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest.
- `direction()` renvoie la direction la plus proche parmi huit : `"N"`, `"NE"`, `"E"`, `"SE"`, `"S"`, `"SW"`, `"W"` ou `"NW"`. Chacune couvre 45° centrés sur elle : `"N"` va de 337,5° à 22,5°, `"NE"` de 22,5° à 67,5°, etc. `heading()` et `direction()` font chacune leur propre mesure : près de la limite entre deux secteurs, la direction affichée peut ne pas correspondre au cap affiché juste avant (par exemple 22° avec `NE`).

Le cap ne tient pas compte de l'inclinaison : une carte penchée donne un cap faux. Pour une carte tenue inclinée, utiliser `headingTiltCompensated()` (voir [Carte tenue inclinée](#carte-tenue-inclinée)). Si le capteur ne répond pas, `heading()` renvoie `NAN` et `direction()` un texte vide (`""`).

### Calibration

Le magnétomètre mesure aussi le champ magnétique de la carte elle-même, plus fort que celui de la Terre : sans calibration, une V1c a lu 176 µT au total, champ terrestre compris, alors que le champ terrestre seul vaut 25 à 65 µT. Sans calibration, le cap est donc faux. Deux façons de calibrer :

- `boussole.calibrate(12)` mesure pendant 12 secondes : tourner lentement la carte dans tous les sens pendant ce temps. La calibration reste en mémoire vive, n'est pas enregistrée et se perd au redémarrage, à chaque Reset et à chaque téléversement. Le programme ci-dessus et l'exemple [**STeaMi → STEAMI_BOARD → Compass**](../../reference/exemples/steami-board/mouvement/boussole.md) la lancent par un appui sur MENU.
- une calibration `cm` enregistrée dans la zone de configuration du DAPLink est appliquée automatiquement au démarrage (voir [Calibrations](../avance/carte.md#calibrations)). `calibrate(12, true)` enregistre une telle calibration (voir [Enregistrer la calibration](#enregistrer-la-calibration)).

Sur une V1c calibrée avec l'exemple Compass, le cap lu face au nord était proche de 359° (`N`) et face à l'est d'environ 70° (`E`) : la boussole indique une direction, pas un cap précis au degré. Les objets métalliques, les aimants et les câbles proches faussent aussi la mesure.

### Enregistrer la calibration

Cet exemple de la bibliothèque, **Fichier → Exemples → STeaMi → STEAMI_BOARD → CompassCalibration** dans l'Arduino IDE, **modifie la carte** : un appui sur A calibre la boussole pendant 12 secondes, puis écrit la calibration dans la zone de configuration du DAPLink ; un appui sur B calibre sans rien écrire. Le cap s'affiche chaque seconde. Ses messages sont en anglais.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/CompassCalibration/CompassCalibration.ino

```

Cet exemple se téléverse depuis la page [Exemples STEAMI_BOARD](../../reference/exemples/steami-board/mouvement/calibration-boussole.md), qui le présente en détail.

`calibrate(12, true)` fait la même mesure que `calibrate(12)`, puis l'enregistre sous la clé `cm` : après un redémarrage, `SteamiCompass` et `SteamiMagnetometer` l'appliquent d'eux-mêmes, sans nouvelle calibration. La zone est relue d'abord, et ses autres réglages (nom de la carte, révision, autres calibrations) sont gardés. `calibrate()` renvoie `true` quand la mesure a réussi, chaque axe assez tourné, avec ou sans `true` en second argument ; avec `true`, il faut aussi que l'écriture dans la zone de configuration ait réussi. Il renvoie `false` pour un axe pas assez tourné, pour `calibrate(0)`, quand le capteur ne répond pas ou qu'une lecture échoue, et, avec `true`, sans zone de configuration, avec une zone illisible ou quand l'écriture échoue. Rien n'est écrit quand un axe n'a pas été assez tourné. Les précautions de cet enregistrement sont décrites dans [Stockage](../fichiers/configuration.md#modifier-la-configuration).

### Nord géographique

Le cap est mesuré par rapport au nord magnétique. `boussole.setDeclination(2.0)` ajoute la déclinaison magnétique du lieu, en degrés, positive vers l'est, pour viser le nord géographique ; elle ne dépasse pas quelques degrés en France métropolitaine. Cet appel peut se faire avant `begin()`.

## Carte tenue inclinée

```cpp file=.external/arduino-steami-sample/examples/boussole/inclinee/inclinee.ino

```

<EssayerExemple id="boussole/inclinee" source="sample" />

Comme pour le programme de la boussole, appuyer d'abord sur MENU et tourner la carte dans tous les sens pendant 12 secondes, sauf si une calibration `cm` est enregistrée sur la carte.

`headingTiltCompensated()` donne le même cap que `heading()`, corrigé de l'inclinaison de la carte avec l'accéléromètre. Il suit la même convention : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest, de 0 à moins de 360. Carte à plat, les deux caps sont égaux. Penchée, jusqu'à 60° environ, la carte garde un cap compensé à peu près stable, alors que le cap à plat s'en écarte. Sur une V1c calibrée, le cap compensé est resté à 6° près du cap mesuré à plat en penchant la carte sur le côté, et à 11° près en levant ou baissant le haut de l'écran.

**Quel cap choisir.** `heading()` suffit pour une carte posée sur une table ou tenue bien à plat. Préférer `headingTiltCompensated()` dès que la carte est penchée : tenue à la main pour lire l'écran, fixée de biais sur un robot ou un objet. En France, où le champ terrestre plonge d'environ 60° vers le sol, une inclinaison de 20° suffit à fausser `heading()` d'une trentaine de degrés.

**Ce qu'il coûte.**

- Chaque appel lit deux capteurs, le magnétomètre et l'accéléromètre ISM330DL.
- Le premier appel démarre l'accéléromètre comme `SteamiAccelerometer::begin()` : il règle l'ISM330DL sur ±8 g à 104 Hz, puis attend 20 ms la première mesure à cette plage. Ce réglage vaut pour toute la carte : un croquis qui avait choisi une autre plage avec le driver ISM330DL la perd.
- Le cap compensé demande une calibration en trois dimensions : celle de `calibrate()`, la calibration `cm` de la zone de configuration ou `Steami.lis2mdl()->calibrateMinmax3d()`, appelée après `boussole.begin()` sur le driver partagé. Un driver créé dans le programme, comme dans la section [Avec le driver LIS2MDL](#avec-le-driver-lis2mdl), ne compte pas : `headingTiltCompensated()` lit le driver partagé. Après `calibrateMinmax2d()` sur ce driver partagé, qui laisse l'axe z sans calibration, le résultat n'a pas de sens.

`headingTiltCompensated()` renvoie `NAN` si le magnétomètre ou l'accéléromètre manque, ou si une lecture échoue. Un accéléromètre absent est signalé une fois, sous le nom `SteamiAccelerometer` (`E10`) et non `SteamiCompass` ; `heading()` reste alors utilisable. `setDeclination()` s'applique aussi au cap compensé. `direction()`, elle, donne toujours la direction du cap à plat.

## Mesurer le champ magnétique

`SteamiMagnetometer` donne le champ magnétique sur les trois axes, en µT, et `strength()` son intensité. Avant toute calibration, ces valeurs contiennent le champ propre de la carte et peuvent dépasser de loin le champ terrestre. Après une calibration (`cm` dans la zone de configuration, ou `calibrate()` comme pour la boussole), ce décalage est retiré : loin des aimants et du métal, `strength()` vaut alors environ 25 à 65 µT. `SteamiMagnetometer` et `SteamiCompass` partagent le même LIS2MDL : une calibration faite par l'une sert à l'autre. L'exemple [**STeaMi → STEAMI_BOARD → Magnetometer**](../../reference/exemples/steami-board/mouvement/magnetometre.md) affiche le champ et se calibre, lui aussi, par un appui sur MENU. Si le capteur ne répond pas, `read()`, `x()`, `y()`, `z()` et `strength()` renvoient `NAN` (affiché `nan`), et `calibrate()` ne fait rien et renvoie `false`.

## Avec le driver LIS2MDL

Composant LIS2MDL, présent sur toutes les releases. Driver : bibliothèque STeaMi.

```cpp file=.external/arduino-steami-sample/examples/boussole/driver-lis2mdl/driver-lis2mdl.ino

```

<EssayerExemple id="boussole/driver-lis2mdl" source="sample" />

Le cap vaut 0° quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, et augmente dans le sens des aiguilles d'une montre : 90° à l'est, 180° au sud, 270° à l'ouest, jamais 360°. `directionLabel()` renvoie l'une des huit directions (`N`, `NE`, `E`…), chacune centrée sur sa valeur : `N` va de 337,5° à 22,5°.

Le cap n'est fiable qu'après une calibration et loin des objets métalliques : sans calibration, le capteur mesure aussi le champ magnétique de la carte elle-même. L'exemple **STeaMi → LIS2MDL → MagneticCalibration** montre comment calibrer la boussole. `headingWithTiltCompensation(Vec3f{ax, ay, az})` corrige l'inclinaison avec l'accélération de l'ISM330DL, en g. Il suit la même convention que `headingFlatOnly()` et lui est égal carte à plat. Il demande `calibrateMinmax3d()`, pas `calibrateMinmax2d()`. `SteamiCompass::headingTiltCompensated()` fait ce calcul avec l'accéléromètre de la carte (voir [Carte tenue inclinée](#carte-tenue-inclinée)).

La classe `SteamiCompass` calcule le même cap, avec `headingFlatOnly()` du driver partagé, et lui applique d'elle-même la calibration `cm` de la zone de configuration du DAPLink. Un driver créé dans le programme, comme ci-dessus, ne reçoit pas cette calibration.

Exemples à essayer sur la carte : [Exemples LIS2MDL](../../reference/exemples/lis2mdl.md).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/mouvement/boussole.md) et [en blocs](../../../blocs/explorer/mouvement/boussole.md).
