---
title: Un cube 3D qui tourne
sidebar_position: 1
description: 'Un cube en fil de fer, en trois couleurs sur une V1c, en blanc sur une V1a ou une V1b.'
---

<!-- cspell:ignore activites projets -->

# Un cube 3D qui tourne

**Ce qu'on observe** : un cube en fil de fer tourne sur lui-même au centre de l'écran, autour de deux axes à la fois. Sur la V1c, deux faces opposées sont tracées en rouge et en cyan, et les quatre arêtes qui les relient en jaune. Toutes les arêtes restent visibles, même celles de l'arrière. Sur une V1a ou une V1b, le même programme détecte l'écran de 128 pixels en niveaux de gris : le cube y tourne sur ses trois axes, en arêtes blanches, d'un degré par image. La console n'écrit que la ligne de la bibliothèque qui donne la release de la carte, `[STeaMi] Board …`.

![Écran rond d'une V1c à trois moments : un cube en fil de fer, une face rouge, une face cyan et quatre arêtes jaunes, vu sous trois angles](/img/software/micropython/jumelles/ecran-cube-3d-v1c.webp)

```python file=.external/micropython-steami-sample/examples/gc9a01/cube-3d/main.py

```

**Dossier** : <LienSample id="gc9a01/cube-3d" />.

**Comment ça marche** : le programme crée `Screen`, de la couche `steami`, et lit sa largeur : 240 pixels pour l'écran de la V1c, 128 pour celui des V1a et V1b (`ECRAN_ROND`). Chaque écran a son propre dessin : `dessiner_cube_rond()` sur la V1c, `dessiner_cube_gris()` sur les V1a et V1b. Sur la V1c, le cube est décrit par ses 8 sommets (`CUBE`), de coordonnées -1 ou 1 sur chaque axe, et ses 12 arêtes (`ARETES`), chacune donnée par les numéros de ses deux sommets. À chaque image, le programme :

1. efface l'écran avec `clear(BLACK)` ;
2. fait tourner chaque sommet, d'abord autour de l'axe vertical d'un angle `angle`, puis autour de l'axe horizontal d'un angle `0,7 × angle` : avec deux vitesses différentes, le mouvement ne se réduit pas à un simple tour autour d'un axe ;
3. éloigne le cube de 4 unités (`+ 4.0` sur `z`), puis projette chaque sommet sur l'écran en perspective : `120 + x × 110 / z`, et de même pour `y`. Diviser par la profondeur `z` rend plus petit ce qui est loin, ce qui donne l'impression de relief. Comme les sommets sont à moins de 1,8 unité du centre du cube, `z` reste toujours positif, et la division ne pose pas de problème ;
4. trace les 12 arêtes avec `line()`, les quatre premières en rouge, les quatre suivantes en cyan et les quatre dernières en jaune (`COULEURS_ARETES[i // 4]`), envoie l'image avec `show()`, et augmente l'angle de 0,08 radian (environ 4,6°).

Le programme ne cache pas les arêtes de l'arrière : c'est pour cela que le cube est en fil de fer. Il n'y a pas de pause : la vitesse de rotation dépend du temps de calcul et surtout de l'envoi de l'image, qui prend environ 74 ms à chaque tour.

Sur les V1a et V1b, `dessiner_cube_gris()` garde trois angles, un par axe, qui augmentent d'un degré à chaque image : le cube tourne autour de x, de y et de z, avec des sommets plus éloignés (`- 150`) et une taille de 700 pour la projection. Les 12 arêtes sont blanches. Le bloc `finally` efface l'écran à l'arrêt, par **Arrêter** ou par Ctrl-C.

Le croquis Arduino équivalent est sur la page [Un cube 3D qui tourne](/docs/software/arduino/explorer/ecran/pilotes/cube-3d).
