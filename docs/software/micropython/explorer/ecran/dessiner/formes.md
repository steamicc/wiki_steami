---
title: Les formes
sidebar_position: 1
description: "Dessiner des lignes, des cercles et des rectangles sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Les formes

```python file=.external/micropython-steami-sample/examples/ecran/formes/main.py

```

**Dossier** : <LienSample id="ecran/formes" />.

Les fonctions de dessin sont décrites dans [Dessiner](./index.md#les-fonctions-de-dessin), et leur placement à partir de `center` et de `radius` dans [Coordonnées et mise à l'échelle](./index.md#coordonnées-et-mise-à-léchelle).

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : un cercle le long du bord, deux lignes en croix, un carré gris autour d'un disque plein et un petit carré blanc plein en bas à droite, en niveaux de gris](/img/software/micropython/jumelles/ecran-formes-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle gris foncé le long du bord, deux lignes vertes en croix, un carré bleu autour d'un disque jaune plein et un petit carré blanc plein en bas à droite](/img/software/micropython/jumelles/ecran-formes-v1c.webp)

</Release>
</ReleaseTabs>

L'exemple [drawing_demo.py](../../../reference/exemples/steami-board/ecran/formes.md) dessine la même scène que l'exemple Arduino Drawing, placée à partir de `center` et de `radius` : le bord de l'écran, deux arcs de jauge (`arc()`), un texte accentué, des rectangles, un disque, un triangle plein (`triangle()`) et un segment. La console affiche toutes les deux secondes la durée de `show()`.
