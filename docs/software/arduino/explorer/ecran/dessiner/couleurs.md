---
title: Les couleurs
sidebar_position: 2
description: "Choisir la couleur d'un dessin ou d'un texte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Les couleurs

Les couleurs sont des valeurs `SteamiRgb`. Sur une V1c, elles s'affichent telles quelles ; sur une V1a ou une V1b, chacune devient l'un des 16 niveaux de gris de l'écran, de 0 (noir) à 15 (blanc), d'après sa luminosité. La bibliothèque en nomme dix :

| Constante          | Rouge, vert, bleu | Niveau de gris (V1a, V1b) |
| ------------------ | ----------------- | :-----------------------: |
| `STEAMI_BLACK`     | 0, 0, 0           |             0             |
| `STEAMI_GRID_DARK` | 51, 51, 51        |             3             |
| `STEAMI_DARK`      | 102, 102, 102     |             6             |
| `STEAMI_BLUE`      | 85, 85, 255       |             6             |
| `STEAMI_RED`       | 255, 85, 85       |             8             |
| `STEAMI_GRAY`      | 153, 153, 153     |             9             |
| `STEAMI_LIGHT`     | 187, 187, 187     |            11             |
| `STEAMI_GREEN`     | 119, 255, 119     |            12             |
| `STEAMI_YELLOW`    | 255, 255, 85      |            14             |
| `STEAMI_WHITE`     | 255, 255, 255     |            15             |

Une autre couleur s'écrit avec ses trois composantes, de 0 à 255 : `SteamiRgb orange(255, 128, 0);`, ou `{255, 128, 0}` partout où une couleur est attendue. `SteamiRgb::gray(8)` donne un niveau de gris, de 0 à 15. Un nombre seul n'est pas une couleur : écrire `SteamiRgb::gray(15)`, et non `15`.

Ce programme dessine neuf bandes, dont une orange, qui n'a pas de constante : `SteamiRgb ORANGE(255, 165, 0);`. La hauteur d'une bande, 10 pixels sur l'écran de 128 pixels, est ramenée à l'écran utilisé par `u(10)`, soit 18 pixels sur celui de 240 : `u(v)` convertit une longueur donnée pour l'écran de 128 pixels (`v × width() / 128`, arrondi vers zéro), comme `screen.u()` en MicroPython.

```cpp file=.external/arduino-steami-sample/examples/ecran/couleurs/couleurs.ino

```

<EssayerExemple id="ecran/couleurs" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : des bandes horizontales : blanc, trois gris, rouge, vert, bleu, jaune et orange](/img/software/arduino/jumelles/ecran-couleurs-v1c.webp)

</Release>
</ReleaseTabs>

Les fonctions de dessin ne corrigent jamais une couleur : sur l'écran en niveaux de gris, `STEAMI_BLUE` sur `STEAMI_DARK` est invisible, puisque les deux donnent le niveau 6. Les [widgets](../widgets/index.md) de `SteamiScreen`, eux, éclaircissent au besoin la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent au moins 4 niveaux au-dessus de leur fond.
