---
title: Jauge
sidebar_position: 2
description: 'Afficher une mesure sur un anneau qui se remplit.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Jauge

```cpp file=.external/arduino-steami-sample/examples/ecran/jauge/jauge.ino

```

<EssayerExemple id="ecran/jauge" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Humidité en titre, une jauge en arc remplie en bleu sur le premier quart, de 0 à 100, et 23.6 % au centre](/img/software/arduino/jumelles/ecran-jauge-v1c.webp)

</Release>
</ReleaseTabs>

`gauge(v, min, max)` trace un anneau de 270° près du bord, ouvert en bas, sur un fond gris foncé (`STEAMI_DARK`). Il se remplit depuis le bas à gauche, dans le sens des aiguilles d'une montre, en proportion de `v` entre `min` et `max`, et les deux bornes s'écrivent en petits chiffres à ses deux bouts. Une valeur hors des bornes est ramenée à la plus proche ; `NAN` laisse l'anneau vide ; avec `min` plus grand que `max`, l'anneau se remplit quand la valeur baisse. La couleur du remplissage, gris clair (`STEAMI_LIGHT`) par défaut, vient en quatrième argument ; un cinquième argument facultatif donne l'épaisseur de l'anneau, en pixels de l'écran utilisé (7 sur l'écran de 128, 13 sur celui de 240 par défaut).

`gauge()` n'écrit ni la valeur ni son unité : appeler `value()` après lui, pour que le texte passe par-dessus l'anneau. Exemple à essayer : [ScreenGauge](../../../reference/exemples/steami-board/ecran/jauge.md).
