---
title: Graphe
sidebar_position: 3
description: "Tracer la courbe des dernières mesures sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Graphe

```python file=.external/micropython-steami-sample/examples/ecran/graphe/main.py

```

**Dossier** : <LienSample id="ecran/graphe" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Pression en titre, 1003 au-dessus d'un graphe gradué 1050, 1k et 950 à l'intérieur du cadre, une courbe plate, WSEN-PADS en bas](/img/software/micropython/jumelles/ecran-graphe-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Pression en titre, 1005 au-dessus d'un graphe gradué 950, 1k et 1050 avec une courbe plate, BME280 en bas](/img/software/micropython/jumelles/ecran-graphe-v1c.webp)

</Release>
</ReleaseTabs>

`graph(liste, min_val=0, max_val=100)` dessine un cadre avec ses bornes et une ligne pointillée au milieu, puis la courbe des valeurs de la liste, de la plus ancienne, à gauche, à la plus récente, à droite. Une valeur `nan` laisse un trou ; avec moins de deux valeurs, le cadre s'affiche sans courbe. Le programme garde lui-même la liste des dernières mesures : `pop(0)` fait oublier la plus ancienne.

Ce programme trace la pression des 30 dernières secondes, de 950 à 1050 hPa, avec le titre « Pression » et le nom du capteur en sous-titre.

`graph()` écrit aussi la partie entière de la dernière valeur au-dessus du cadre (`--` quand la liste est vide) : ne pas y ajouter de `value()`. Sur l'écran de 128 pixels, un titre court comme « Pression » reste au-dessus de cette valeur, mais un titre plus long descend pour tenir dans le cercle et la chevauche : mettre alors la légende en bas, avec `subtitle()`. Exemple à essayer : [graph_demo.py](../../../reference/exemples/steami-board/ecran/graphe.md).
