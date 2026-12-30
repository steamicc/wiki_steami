---
title: Menu
sidebar_position: 4
description: 'Afficher une liste et y choisir une ligne avec les boutons.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Menu

```python file=.external/micropython-steami-sample/examples/ecran/menu/main.py

```

**Dossier** : <LienSample id="ecran/menu" />.

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1a ou V1b : Menu en titre, Temp. surligné avec une flèche, puis Humidite, Pression et Boussole](/img/software/micropython/jumelles/ecran-menu-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Menu en titre, Température surligné en gris avec une flèche, puis Humidité, Pression et Boussole](/img/software/micropython/jumelles/ecran-menu-v1c.webp)

</Release>
</ReleaseTabs>

`menu(liste, selected=i)` écrit les éléments un par ligne, en gris, centrés sur l'écran ; l'élément d'indice `i` s'écrit en blanc sur une barre gris foncé, avec `>` au bord gauche de la barre. Les deux écrans montrent six lignes : une liste plus longue défile pour garder la sélection visible. `menu()` ne vérifie pas l'indice : le programme le garde lui-même entre 0 et `len(liste) - 1`, comme le fait ici le `%`.

Dans ce programme, les boutons UP et DOWN du D-PAD déplacent la sélection, lus par `was_pressed()` de `steami.Buttons` ; au-dessus du premier élément, elle revient au dernier. L'exemple [ddap_menu.py](../../../reference/exemples/steami-board/ecran/menu.md) fait de même en lisant le D-PAD avec le pilote `MCP23009E`.
