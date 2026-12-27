---
title: Un cube 3D qui tourne
sidebar_position: 1
description: 'Un cube en fil de fer, en trois couleurs sur une V1c, en blanc sur une V1a ou une V1b.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un cube 3D qui tourne

**Ce qu'on observe** : un cube en fil de fer tourne sur lui-même au centre de l'écran, autour de deux axes à la fois. Le croquis détecte l'écran de la carte et fonctionne sur les trois releases. Sur la V1c, deux faces opposées sont tracées en rouge et en cyan, et les quatre arêtes qui les relient en jaune. Sur une V1a ou une V1b, le cube est blanc, plus petit et plus lent. Toutes les arêtes restent visibles, même celles de l'arrière. La console n'écrit rien, sauf `Pas d'écran :` suivi de la raison, quand l'écran ne démarre pas : le croquis s'arrête alors.

![Écran rond d'une V1c à trois moments : un cube en fil de fer, une face rouge, une face cyan et quatre arêtes jaunes, vu sous trois angles](/img/software/micropython/jumelles/ecran-cube-3d-v1c.webp)

```cpp file=.external/arduino-steami-sample/examples/gc9a01/cube-3d/cube-3d.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre : l'image de la V1c, de 115 200 octets, est un seul grand bloc (voir [Écran](/docs/software/arduino/explorer/ecran)). Le programme lit ensuite la largeur de l'écran, `screen.width()` : 240 pixels sur une V1c, 128 sur une V1a ou une V1b. Chaque écran a ses réglages, rangés dans quatre variables : le centre de la projection, son échelle, le pas de la rotation et la pause entre deux images.

Le cube est décrit par ses 8 sommets, de coordonnées -1 ou 1 sur chaque axe, et ses 12 arêtes, chacune donnée par les numéros de ses deux sommets. À chaque image, `loop()` :

1. efface l'image avec `clear(STEAMI_BLACK)` ;
2. fait tourner chaque sommet, d'abord autour de l'axe vertical d'un angle `angle`, puis autour de l'axe horizontal d'un angle `0,7 × angle` : avec deux vitesses différentes, le mouvement ne se réduit pas à un simple tour autour d'un axe ;
3. éloigne le cube de 4 unités (`+ 4.0f` sur `z`), puis projette chaque sommet sur l'écran en perspective : `centre + x × échelle / z`, et de même pour `y`. Diviser par la profondeur `z` rend plus petit ce qui est loin, ce qui donne l'impression de relief. Comme les sommets sont à moins de 1,8 unité du centre du cube, `z` reste toujours positif, et la division ne pose pas de problème ;
4. trace les 12 arêtes avec `line()`, envoie l'image avec `show()`, et augmente l'angle du pas de la rotation.

Les réglages de la V1c sont le centre 120, l'échelle 110, un pas de 0,08 radian (environ 4,6°) et aucune pause : la vitesse dépend du temps de calcul et surtout de l'envoi de l'image. Les arêtes sont tracées en trois couleurs, `edgeColors[i / 4]` : les quatre premières en rouge, les quatre suivantes en cyan et les quatre dernières en jaune. Les réglages d'une V1a ou d'une V1b sont le centre 64, l'échelle 42, un pas de 0,06 radian (environ 3,4°) et une pause de 30 ms entre deux images, qui fixe alors la vitesse : au plus 26 images par seconde environ, et au moins 4,0 s pour un tour complet autour de l'axe vertical. Les arêtes y sont toutes blanches.

Le programme ne cache pas les arêtes de l'arrière : c'est pour cela que le cube est en fil de fer.

Le programme MicroPython équivalent est sur la page [Un cube 3D qui tourne](/docs/software/micropython/explorer/ecran/pilotes/cube-3d). Sur une V1a ou une V1b, son cube tourne autour de trois axes.

<EssayerExemple id="gc9a01/cube-3d" source="sample" />
