---
title: Les couleurs
sidebar_position: 2
description: "Choisir la couleur d'un dessin ou d'un texte."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Les couleurs

```python file=.external/micropython-steami-sample/examples/ecran/couleurs/main.py

```

![Écran rond de 240 pixels d'une V1c : neuf bandes, de haut en bas blanc, gris clair, gris, gris foncé, rouge, vert, bleu, jaune et orange](/img/software/micropython/jumelles/ecran-couleurs-v1c.webp)

**Dossier** : <LienSample id="ecran/couleurs" />.

Une couleur est un triplet `(rouge, vert, bleu)` de valeurs de 0 à 255. `steami_screen` en nomme neuf :

| Constante | Rouge, vert, bleu | Niveau de gris (V1a, V1b) |
| --------- | ----------------- | :-----------------------: |
| `BLACK`   | 0, 0, 0           |             0             |
| `DARK`    | 102, 102, 102     |             6             |
| `BLUE`    | 85, 85, 255       |             6             |
| `RED`     | 255, 85, 85       |             8             |
| `GRAY`    | 153, 153, 153     |             9             |
| `LIGHT`   | 187, 187, 187     |            11             |
| `GREEN`   | 119, 255, 119     |            12             |
| `YELLOW`  | 255, 255, 85      |            14             |
| `WHITE`   | 255, 255, 255     |            15             |

L'écran ne les affiche pas de la même façon selon la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Chaque couleur devient l'un des 16 niveaux de gris de l'écran, de 0 (noir) à 15 (blanc), d'après sa luminosité. Deux couleurs peuvent donner le même niveau : `BLUE` sur `DARK` est invisible, puisque les deux donnent le niveau 6.

</Release>
<Release releases="v1c">

L'image de l'écran couleur tient en 28 800 octets parce que chaque pixel y est l'une des 16 couleurs d'une palette fixe : une image de 115 200 octets en couleurs complètes ne tiendrait pas en mémoire à côté du Bluetooth. Les neuf constantes sont dans cette palette, avec `(51, 51, 51)`, un gris très sombre, et six autres couleurs : cyan `(85, 255, 255)`, magenta `(255, 85, 255)`, orange `(255, 165, 0)`, vert foncé `(0, 128, 0)`, rouge foncé `(128, 0, 0)` et bleu foncé `(0, 0, 128)`.

Une autre couleur s'affiche comme la couleur la plus proche de la palette, ce qui peut surprendre : `(0, 255, 0)` est plus proche du vert foncé `(0, 128, 0)` que de `GREEN`, et s'affiche donc en vert foncé. Pour une couleur exacte, utiliser les constantes ou les triplets de la palette.

</Release>
</ReleaseTabs>

Les fonctions de dessin ne corrigent jamais une couleur. Les [widgets](../widgets/index.md), eux, éclaircissent au besoin la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent visibles sur leur fond en niveaux de gris.
