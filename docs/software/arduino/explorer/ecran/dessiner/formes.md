---
title: Les formes
sidebar_position: 1
description: "Dessiner des lignes, des cercles et des rectangles sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Les formes

```cpp file=.external/arduino-steami-sample/examples/ecran/formes/formes.ino

```

<EssayerExemple id="ecran/formes" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : deux lignes vertes en croix, un carré bleu autour d'un disque jaune plein et un petit carré blanc plein en bas à droite](/img/software/arduino/jumelles/ecran-formes-v1c.webp)

</Release>
</ReleaseTabs>

Ce programme place chaque forme à partir de `centerX()`, `centerY()` et `radius()`, et non en pixels écrits en dur : la scène garde les mêmes proportions sur les deux écrans. L'écran est rond : les coins de l'image ne s'affichent pas. Les fonctions de dessin sont décrites dans [Dessiner](./index.md#dessiner-avec-steamidisplay).
