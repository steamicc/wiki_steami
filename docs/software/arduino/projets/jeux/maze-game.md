---
title: Le labyrinthe à incliner
sidebar_position: 15
description: 'Pencher la carte pour trouver la sortie, au plus court.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le labyrinthe à incliner

Pencher la carte pour faire rouler la bille blanche jusqu'à l'arrivée, le disque vert. Le labyrinthe change à chaque partie, et le score est de 1000 points pour le plus court chemin.

**Ce qu'on observe** : au démarrage, la console écrit la ligne de la bibliothèque qui donne la release de la carte, puis `Nouveau labyrinthe, chemin le plus court :` suivi de la longueur du plus court chemin, en pas, et de `pas.` Pendant deux secondes, l'écran affiche le titre `LABYRINTHE`, un visage souriant et `Incliner !`. Il montre ensuite un labyrinthe de 11 × 11 cases : les murs en bleu, la bille dans le coin en haut à gauche, l'arrivée dans le coin opposé. La bille roule d'une case vers le côté le plus bas, puis d'une autre tant que la carte reste penchée, jusqu'à un mur.

À l'arrivée, la console écrit `Arrivée en`, le nombre de pas, puis `pas, score` et le score. Pendant quatre secondes, l'écran affiche `GAGNE !` en vert, le score en grand avec l'unité `pts`, puis `Pas :` et `Meilleur :`, suivis du nombre de pas joués et du plus court chemin. Une nouvelle partie commence ensuite, avec un autre labyrinthe, par le même écran de départ. Le jeu ne s'arrête pas de lui-même.

Sur les V1a et V1b, l'écran est en niveaux de gris : les murs y sont gris moyen (niveau 6 sur 15), l'arrivée gris clair (niveau 12) et la bille blanche.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/maze-game/maze-game.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre (voir [Écran](/docs/software/arduino/explorer/ecran)). La fonction `layout()` calcule ensuite la place du labyrinthe, puis le programme vérifie l'ISM330DL avec `begin()`. S'il ne répond pas, il écrit `ISM330DL absent.` dans la console, le titre `LABYRINTHE` et, en rouge, `ISM330DL` et `absent` sur l'écran, puis s'arrête.

Pour que chaque démarrage donne d'autres labyrinthes, le programme prépare le tirage au hasard avec `randomSeed()` : il mélange le compteur de microsecondes du microcontrôleur, `micros()`, avec huit lectures brutes de l'accéléromètre, à 10 ms d'intervalle, dont les plus petites variations ne se répètent pas d'un démarrage à l'autre.

Le labyrinthe est une grille de 11 × 11 cases dont le bord n'est fait que de murs. Les cases de ligne et de colonne impaires sont des salles, 5 × 5 en tout ; les autres sont des murs, tant qu'aucun passage ne les a creusées. La fonction `generateMaze()` le tire au hasard par un **parcours en profondeur** : partant de la salle du départ, elle ouvre un passage vers une salle voisine pas encore visitée, choisie au hasard, en retirant le mur qui les sépare, et revient en arrière quand il n'y en a plus. Elle garde le chemin parcouru dans un tableau, au lieu de s'appeler elle-même. Le labyrinthe obtenu est parfait : entre deux cases, il existe un seul chemin sans détour. La fonction `shortestPath()` en mesure ensuite la longueur, du départ à l'arrivée, par un **parcours en largeur** : c'est le nombre écrit dans la console après `chemin le plus court :`. Les pas se comptent en cases : passer d'une salle à la suivante prend deux pas, et le plus court chemin ne descend jamais sous 16 pas, 8 vers le bas et 8 vers la droite.

Toutes les 180 ms (`MOVE_PERIOD_MS`), la fonction `rollBall()` lit l'accélération et cherche le côté le plus bas de l'écran : la droite quand y est positif, le haut quand x est positif (voir [Orientation](/docs/software/arduino/reference/exemples/ism330dl#orientation)). Elle essaie d'abord l'axe le plus penché, s'il dépasse 0,30 g (`TILT_THRESHOLD_G`), soit une pente de 17° environ. Si un mur bloque, elle essaie l'autre axe, s'il dépasse lui aussi ce seuil : en gardant la carte penchée en diagonale, la bille se glisse dans un couloir de côté dès qu'elle passe devant. Quand la bille bouge, le programme compte un pas et redessine le labyrinthe ; sinon, l'image reste à l'écran.

Chaque pas compte, retours en arrière compris. Le score vaut 1000 points si la bille n'a pas fait plus de pas que le plus court chemin, sinon 1000 × (plus court chemin / pas joués), arrondi à l'entier inférieur : deux fois plus de pas que nécessaire donnent 500 points.

Le labyrinthe tient dans le plus grand carré qui rentre dans l'écran rond, de côté rayon × √2 : 90 pixels sur les V1a et V1b, 169 sur la V1c. Une case mesure ce côté divisé par 11, soit 8 pixels sur les V1a et V1b et 15 sur la V1c, et le labyrinthe est centré. Les murs sont des carrés pleins ; la bille et l'arrivée sont des disques d'un rayon d'une demi-case moins un pixel. L'écran de départ utilise `title()`, `face()` et `subtitle()`, celui de la victoire `title()`, `value()` et `subtitle()` (voir [Écran](/docs/software/arduino/explorer/ecran)).

**En MicroPython** : [Le labyrinthe à incliner](/docs/software/micropython/projets/jeux/maze-game), avec le même labyrinthe de 11 × 11 cases, le même seuil de 0,3 g et le même score sur 1000 points ; le joueur y avance toutes les 200 ms.

<EssayerExemple id="ism330dl/maze-game" source="sample" />

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
