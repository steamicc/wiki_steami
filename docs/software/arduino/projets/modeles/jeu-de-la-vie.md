---
title: Le jeu de la vie
sidebar_position: 3
description: 'Deux règles simples, des formes imprévues.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le jeu de la vie

Une grille de cellules, vivantes ou mortes, imaginée par le mathématicien John Conway. Une cellule vivante survit avec deux ou trois voisines vivantes ; une cellule morte naît avec exactement trois. A sème une nouvelle grille, B met en pause.

![Écran rond de la carte : des groupes de cellules vertes sur une grille noire](/img/software/micropython/projets/jeu-de-la-vie.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/jeu-de-la-vie/jeu-de-la-vie.ino

```

<EssayerExemple id="projets/jeu-de-la-vie" source="sample" />

Le croquis compte à l'envers : chaque cellule vivante ajoute 1 au compte de ses huit voisines. Il applique ensuite les deux règles à toute la grille d'un coup. Les bords se rejoignent : ce qui sort à droite revient à gauche.

**Défi** : faire apparaître un **planeur** avec le bouton du haut de la croix. Ces cinq cellules se déplacent en diagonale : (1, 0), (2, 1), (0, 2), (1, 2) et (2, 2), en (colonne, ligne).

<details>
<summary>Une solution</summary>

Dans `loop()`, vider la grille, puis y poser les cinq cellules. Ajouter 6 les éloigne du bord de l'écran rond :

```cpp norun
  if (boutons.wasPressed(SteamiButton::UP)) {
    const int PLANEUR[5][2] = {{1, 0}, {2, 1}, {0, 2}, {1, 2}, {2, 2}};
    memset(vivantes, 0, sizeof(vivantes));
    for (int i = 0; i < 5; i++) {
      vivantes[PLANEUR[i][1] + 6][PLANEUR[i][0] + 6] = true;
    }
    numero = 0;
  }
```

</details>

**En MicroPython** : [Le jeu de la vie](/docs/software/micropython/projets/modeles/jeu-de-la-vie).

**Pour comprendre** : [Les formes](/docs/software/arduino/explorer/ecran/dessiner/formes).
