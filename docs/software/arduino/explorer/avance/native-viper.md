---
title: 'Aller plus vite : native et viper'
sidebar_position: 3
description: "Mesurer la durée d'un calcul avec micros()."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Aller plus vite : `native` et `viper`

![Trois personnages foncent vers l'arrivée : à pied, à vélo et sur une luge à réaction](/img/software/explorer/native-viper-banniere.webp)

Sans objet en Arduino : le compilateur traduit déjà tout le croquis en code machine ARM (Thumb-2) avant le téléversement, et il n'y a pas d'interpréteur à contourner. Ce qui compte, c'est ce que fait la boucle et le type de ses variables : le processeur calcule directement sur des entiers de 32 bits (`int`, `uint32_t`), alors qu'un entier de 64 bits (`uint64_t`) demande plusieurs instructions.

Pour savoir combien de temps prend un calcul, lire `micros()` avant et après :

```cpp file=.external/arduino-steami-sample/examples/avance/duree-boucle/duree-boucle.ino

```

<EssayerExemple id="avance/duree-boucle" source="sample" />

## Essayer

[![La vraie somme vaut 4 999 950 000 ; sur 32 bits, un tour complet de 4 294 967 296 est perdu et il reste 704 982 704, un résultat faux](/img/diagrams/avance-native-viper.svg)](pathname:///img/diagrams/avance-native-viper.svg)

1. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur le bouton Reset de la carte : il écrit d'abord la fréquence du processeur (`SystemCoreClock`).
2. Lire les lignes `32 bits` et `64 bits` : la même somme des entiers de 0 à 9 999, `49995000`, avec la durée de chaque calcul en microsecondes. Sur une V1c, la boucle sur 64 bits a pris environ un quart de temps de plus.
3. Lire les deux dernières lignes, pour `n = 100000` : `somme64()` donne `4999950000`, le bon résultat. `somme32()` donne `704982704`, sans erreur : la somme dépasse le plus grand `uint32_t`.
4. Remplacer `taille = 10000` par `taille = 20000`, puis téléverser : la somme devient `199990000` et les deux durées doublent environ.

## Comment ça marche

Les durées dépendent de la fréquence du processeur, leur rapport non. Le mot-clé `volatile` sur `taille` force le croquis à lire `taille` au moment du calcul : sans lui, le compilateur, qui connaît la valeur, pourrait faire le calcul pendant la compilation, et la mesure ne vaudrait plus rien.

`micros()` compte les microsecondes depuis le démarrage, sur un `unsigned long` de 32 bits : il repasse à 0 après environ 71 minutes. La différence `micros() - debut` reste juste par-dessus ce passage, tant que la durée mesurée est plus courte.
