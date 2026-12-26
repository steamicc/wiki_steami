---
title: Le cap, carte inclinée
sidebar_position: 2
description: "Corriger l'inclinaison avec l'accéléromètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le cap, carte inclinée

![Un bateau penche sur les vagues ; à bord, un personnage garde les yeux sur sa boussole](/img/software/explorer/boussole-inclinee-banniere.webp)

Ce croquis écrit deux caps côte à côte, deux fois par seconde : celui qui suppose la carte à plat, et celui qui est corrigé de l'inclinaison.

```cpp file=.external/arduino-steami-sample/examples/boussole/inclinee/inclinee.ino

```

<EssayerExemple id="boussole/inclinee" source="sample" />

## Essayer

[![La carte vue de côté, la prise USB vers l'est : à plat, les deux caps valent 90° ; côté USB levé ou baissé de 20°, le cap à plat passe à environ 120° ou 60°, le cap compensé reste près de 90°](/img/diagrams/boussole-inclinee.svg)](pathname:///img/diagrams/boussole-inclinee.svg)

1. Appuyer sur MENU et tourner lentement la carte dans tous les sens pendant 12 secondes, jusqu'à `Calibration terminée. Pencher la carte sans la tourner.` (voir [Calibration](/docs/software/arduino/explorer/mouvement/boussole/a-plat#calibration)). Cette étape est inutile si une calibration `cm` est enregistrée sur la carte.
2. Poser la carte à plat et la tourner pour que le bord qui porte, au dos, le connecteur USB pointe vers l'est : le moniteur série affiche environ `à plat : 90 deg   compensé : 90 deg`.
3. Lever ce bord d'environ 20°, sans tourner la carte : le cap à plat s'écarte, vers 120 par exemple, alors que le cap compensé reste près de 90.
4. Baisser ce bord d'environ 20° : le cap à plat s'écarte dans l'autre sens, vers 60 par exemple. Le cap compensé bouge peu.

## Comment ça marche

`headingTiltCompensated()` donne le même cap que `heading()`, corrigé de l'inclinaison de la carte avec l'accéléromètre. Il suit la même convention : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest, de 0 à moins de 360. Carte à plat, les deux caps sont égaux. Penchée, jusqu'à 60° environ, la carte garde un cap compensé à peu près stable, alors que le cap à plat s'en écarte. Sur une V1c calibrée, le cap compensé est resté à 6° près du cap mesuré à plat en penchant la carte sur le côté, et à 11° près en levant ou baissant le haut de l'écran.

**Quel cap choisir.** `heading()` suffit pour une carte posée sur une table ou tenue bien à plat. Préférer `headingTiltCompensated()` dès que la carte est penchée : tenue à la main pour lire l'écran, fixée de biais sur un robot ou un objet. En France, où le champ terrestre plonge d'environ 60° vers le sol, une inclinaison de 20° suffit à fausser `heading()` d'une trentaine de degrés.

**Ce qu'il coûte.**

- Chaque appel lit deux capteurs, le magnétomètre et l'accéléromètre ISM330DL.
- Le premier appel démarre l'accéléromètre comme `SteamiAccelerometer::begin()` : il règle l'ISM330DL sur ±8 g à 104 Hz, puis attend 20 ms la première mesure à cette plage. Ce réglage vaut pour toute la carte : un croquis qui avait choisi une autre plage avec le pilote ISM330DL la perd.
- Le cap compensé demande une calibration en trois dimensions : celle de `calibrate()`, la calibration `cm` de la zone de configuration ou `Steami.lis2mdl()->calibrateMinmax3d()`, appelée après `boussole.begin()` sur le pilote partagé. Un pilote créé dans le programme, comme sur la page [Avec le pilote LIS2MDL](/docs/software/arduino/explorer/mouvement/boussole/pilote), ne compte pas : `headingTiltCompensated()` lit le pilote partagé. Après `calibrateMinmax2d()` sur ce pilote partagé, qui laisse l'axe z sans calibration, le résultat n'a pas de sens.

`headingTiltCompensated()` renvoie `NAN` si le magnétomètre ou l'accéléromètre manque, ou si une lecture échoue. Un accéléromètre absent est signalé une fois, sous le nom `SteamiAccelerometer` (`E10`) et non `SteamiCompass` ; `heading()` reste alors utilisable. `setDeclination()` s'applique aussi au cap compensé. `direction()`, elle, donne toujours la direction du cap à plat.
