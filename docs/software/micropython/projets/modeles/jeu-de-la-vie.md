---
title: Le jeu de la vie
sidebar_position: 3
description: 'Deux règles simples, des formes imprévues.'
---

<!-- cspell:ignore activites projets -->

# Le jeu de la vie

Une grille de cellules, vivantes ou mortes, imaginée par le mathématicien John Conway. Une cellule vivante survit avec deux ou trois voisines vivantes ; une cellule morte naît avec exactement trois. A sème une nouvelle grille, B met en pause.

![Écran rond de la carte : des groupes de cellules vertes sur une grille noire](/img/software/micropython/projets/jeu-de-la-vie.webp)

```python file=.external/micropython-steami-sample/examples/projets/jeu-de-la-vie/main.py

```

Le programme compte à l'envers : chaque cellule vivante ajoute 1 au compte de ses huit voisines. Il applique ensuite les deux règles à toute la grille d'un coup. Les bords se rejoignent : ce qui sort à droite revient à gauche.

**Défi** : faire apparaître un **planeur** avec le bouton du haut de la croix. Ces cinq cellules se déplacent en diagonale : (1, 0), (2, 1), (0, 2), (1, 2) et (2, 2), en (colonne, ligne).

<details>
<summary>Une solution</summary>

Partir d'une grille vide, puis y poser les cinq cellules. Ajouter 6 les éloigne du bord de l'écran rond :

```python norun
    if boutons.was_pressed('UP'):
        vivantes = bytearray(COTE * COTE)
        for colonne, ligne in ((1, 0), (2, 1), (0, 2), (1, 2), (2, 2)):
            vivantes[(ligne + 6) * COTE + colonne + 6] = 1
        numero = 0
```

</details>

**Dossier** : <LienSample id="projets/jeu-de-la-vie" />.

**En Arduino** : [Le jeu de la vie](/docs/software/arduino/projets/modeles/jeu-de-la-vie).

**Pour comprendre** : [Les formes](/docs/software/micropython/explorer/ecran/dessiner/formes).
