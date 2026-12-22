---
title: Le cap, carte inclinée
sidebar_position: 2
description: "Corriger l'inclinaison avec l'accéléromètre."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le cap, carte inclinée

Ce croquis écrit deux caps côte à côte, deux fois par seconde : celui qui suppose la carte à plat, et celui qui est corrigé de l'inclinaison. Pencher la carte sans la tourner pour voir le premier changer alors que le second reste à peu près le même.

```cpp file=.external/arduino-steami-sample/examples/boussole/inclinee/inclinee.ino

```

<EssayerExemple id="boussole/inclinee" source="sample" />

Appuyer d'abord sur MENU et tourner la carte dans tous les sens pendant 12 secondes, sauf si une calibration `cm` est enregistrée sur la carte (voir [Calibration](/docs/software/arduino/explorer/mouvement/boussole/a-plat#calibration)).

`headingTiltCompensated()` donne le même cap que `heading()`, corrigé de l'inclinaison de la carte avec l'accéléromètre. Il suit la même convention : 0 quand le haut de l'écran (le bord de la carte qui porte, au dos, le connecteur USB) pointe vers le nord, 90 vers l'est, 180 vers le sud et 270 vers l'ouest, de 0 à moins de 360. Carte à plat, les deux caps sont égaux. Penchée, jusqu'à 60° environ, la carte garde un cap compensé à peu près stable, alors que le cap à plat s'en écarte. Sur une V1c calibrée, le cap compensé est resté à 6° près du cap mesuré à plat en penchant la carte sur le côté, et à 11° près en levant ou baissant le haut de l'écran.

**Quel cap choisir.** `heading()` suffit pour une carte posée sur une table ou tenue bien à plat. Préférer `headingTiltCompensated()` dès que la carte est penchée : tenue à la main pour lire l'écran, fixée de biais sur un robot ou un objet. En France, où le champ terrestre plonge d'environ 60° vers le sol, une inclinaison de 20° suffit à fausser `heading()` d'une trentaine de degrés.

**Ce qu'il coûte.**

- Chaque appel lit deux capteurs, le magnétomètre et l'accéléromètre ISM330DL.
- Le premier appel démarre l'accéléromètre comme `SteamiAccelerometer::begin()` : il règle l'ISM330DL sur ±8 g à 104 Hz, puis attend 20 ms la première mesure à cette plage. Ce réglage vaut pour toute la carte : un croquis qui avait choisi une autre plage avec le driver ISM330DL la perd.
- Le cap compensé demande une calibration en trois dimensions : celle de `calibrate()`, la calibration `cm` de la zone de configuration ou `Steami.lis2mdl()->calibrateMinmax3d()`, appelée après `boussole.begin()` sur le driver partagé. Un driver créé dans le programme, comme sur la page [Avec le pilote LIS2MDL](/docs/software/arduino/explorer/mouvement/boussole/pilote), ne compte pas : `headingTiltCompensated()` lit le driver partagé. Après `calibrateMinmax2d()` sur ce driver partagé, qui laisse l'axe z sans calibration, le résultat n'a pas de sens.

`headingTiltCompensated()` renvoie `NAN` si le magnétomètre ou l'accéléromètre manque, ou si une lecture échoue. Un accéléromètre absent est signalé une fois, sous le nom `SteamiAccelerometer` (`E10`) et non `SteamiCompass` ; `heading()` reste alors utilisable. `setDeclination()` s'applique aussi au cap compensé. `direction()`, elle, donne toujours la direction du cap à plat.
