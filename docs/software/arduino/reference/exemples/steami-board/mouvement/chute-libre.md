---
title: 'Exemple FreeFall : chute libre'
sidebar_position: 3
sidebar_label: 'Chute libre'
description: 'Exemple FreeFall de la bibliothèque Arduino STeaMi : détecter une chute libre de la carte, la signaler par un bip et compter les chutes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple FreeFall : chute libre

Exemple **FreeFall** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : détecter chaque chute libre de la carte, la signaler par un bip du buzzer et en écrire le numéro dans la console.

## Ce qu'on observe

À chaque chute libre de la carte, le buzzer bipe et la console écrit le numéro de la chute : `Fall 1`, `Fall 2`… Laisser tomber la carte de quelques centimètres sur un coussin. Rien ne s'écrit tant que la carte ne tombe pas.

[![La carte tenue au-dessus d'un coussin : rien ne s'écrit. Lâchée de quelques centimètres : le buzzer bipe et la console écrit Fall 1.](/img/diagrams/exemple-chute-libre-arduino.svg)](pathname:///img/diagrams/exemple-chute-libre-arduino.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/FreeFall/FreeFall.ino

```

<EssayerExemple id="STEAMI_BOARD/FreeFall" />

## Comment ça marche

Au repos, l'accéléromètre mesure la pesanteur, 1 g ; pendant une chute libre, il ne mesure presque plus rien. `isFalling()` vaut `true` quand `strength()` passe sous 0,3 g ; `isFalling(0.5)` change ce seuil. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 5 ms pour ne pas la manquer. `falling` retient l'état précédent : la chute ne compte qu'une fois, au moment où `isFalling()` passe à `true`. `tone(SPEAKER, 1760, 150)` joue un la aigu pendant 150 ms sans bloquer la boucle.

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer`, et `isFalling()` renvoie toujours `false`.

## En MicroPython

Il n'existe pas d'exemple jumeau en MicroPython. La détection de chute y est dans l'exemple [Orientation](../../../../../micropython/reference/exemples/steami-board/mouvement/orientation.md), qui écrit `Falling!` avec `is_falling()`, plusieurs fois pour une même chute. La fonction est décrite dans [Orientation et chute](/docs/software/micropython/explorer/mouvement/orientation).
