---
title: 'Simuler et modéliser'
sidebar_position: 4
description: 'Trois modèles scientifiques en MicroPython pour la carte STeaMi : états de la matière, calcul de pi au hasard et jeu de la vie.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore projets  -->

# Simuler et modéliser

Un modèle remplace une situation réelle par des règles simples. Il aide à la comprendre, à condition de savoir ce qu'il laisse de côté.

<TOCInline toc={toc} />

## Solide, liquide, gaz {#etats-matiere}

Vingt particules réagissent à la température de la carte. Cette matière imaginaire fond à 26 °C et bout à 30 °C : souffler sur la carte, ou la tenir entre ses mains, suffit à la réchauffer. Dans le simulateur, déplacer le curseur **Température**.

![Trois écrans ronds côte à côte : particules bleues bien rangées pour Solide, blanches au fond du récipient pour Liquide, rouges et dispersées pour Gaz](/img/software/micropython/projets/etats-matiere.webp)

```python file=.external/micropython-steami-sample/examples/projets/etats-matiere/main.py

```

Solide : chaque particule tremble autour de sa place. Liquide : elles se déplacent au hasard, sans dépasser la surface. Gaz : elles filent tout droit et rebondissent. Leur **nombre** ne change jamais. Le modèle ignore beaucoup de choses : les particules réelles sont bien plus nombreuses, se cognent entre elles et s'attirent.

**Défi** : faire accélérer les particules du gaz quand la température monte.

<details>
<summary>Une solution</summary>

À 30 °C, la vitesse ne change pas ; à 40 °C, elle double. `int()` et `//` gardent un nombre entier de pixels :

```python norun
        particules[i][axe] += vitesses[i][axe] * int(temperature - 20) // 10
```

</details>

**Dossier** : <LienSample id="projets/etats-matiere" />.

## Trouver pi au hasard {#pi-au-hasard}

La carte lance des points au hasard dans un carré. Certains tombent dans le disque, en jaune, les autres dans les coins, en bleu. Leur proportion donne une valeur de pi.

![Écran rond de la carte : un carré rempli de points, jaunes dans le disque et bleus dans les coins, et une valeur de pi proche de 3,14](/img/software/micropython/projets/pi-au-hasard.webp)

```python file=.external/micropython-steami-sample/examples/projets/pi-au-hasard/main.py

```

Pour un carré de côté 2, la surface vaut 4 et celle du disque vaut pi. La part de points dans le disque est donc proche de pi / 4. Le résultat s'améliore lentement : pour une décimale de plus, il faut environ cent fois plus de points.

**Défi** : arrêter le programme dès que pi arrondi vaut 3,14, et afficher le nombre de points. Est-ce une bonne façon de savoir si le calcul est précis ?

<details>
<summary>Une solution</summary>

Créer `valeur = 0` avant la boucle, puis changer sa condition :

```python norun
valeur = 0
while round(valeur, 2) != 3.14:
    ...
```

Une dernière ligne, après la boucle :

```python norun
print('3.14 après', points, 'points')
```

Relancer plusieurs fois : le nombre change beaucoup. Le programme peut tomber sur 3,14 par chance, avec peu de points. S'arrêter au moment qui arrange n'est pas une preuve de précision.

</details>

**Dossier** : <LienSample id="projets/pi-au-hasard" />.

## Le jeu de la vie {#jeu-de-la-vie}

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
