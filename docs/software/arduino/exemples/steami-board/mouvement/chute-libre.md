---
title: "Chute libre"
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Chute libre

<!-- ORIGINE steami-board.md#freefall : FreeFall -->
**Ce qu'on observe** : à chaque chute libre de la carte, le buzzer bipe et la console écrit le numéro de la chute : `Fall 1`, `Fall 2`… Laisser tomber la carte de quelques centimètres sur un coussin. Rien ne s'écrit tant que la carte ne tombe pas.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/FreeFall/FreeFall.ino

```

**Comment ça marche** : au repos, l'accéléromètre mesure la pesanteur, 1 g ; pendant une chute libre, il ne mesure presque plus rien. `isFalling()` vaut `true` quand `strength()` passe sous 0,3 g ; `isFalling(0.5)` change ce seuil. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 5 ms pour ne pas la manquer. `falling` retient l'état précédent : la chute ne compte qu'une fois, au moment où `isFalling()` passe à `true`. `tone(SPEAKER, 1760, 150)` joue un la aigu pendant 150 ms sans bloquer la boucle.

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer`, et `isFalling()` renvoie toujours `false`.

<EssayerExemple id="STEAMI_BOARD/FreeFall" />
