---
title: 'Aller plus vite : native et viper'
sidebar_position: 3
description: "Mesurer la durée d'un calcul avec micros()."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Aller plus vite : `native` et `viper`

Sans objet en Arduino : le compilateur traduit déjà tout le croquis en code machine ARM (Thumb-2) avant le téléversement, et il n'y a pas d'interpréteur à contourner. Ce qui compte, c'est ce que fait la boucle et le type de ses variables : le processeur calcule directement sur des entiers de 32 bits (`int`, `uint32_t`), alors qu'un entier de 64 bits (`uint64_t`) demande plusieurs instructions.

Pour savoir combien de temps prend un calcul, lire `micros()` avant et après :

```cpp file=.external/arduino-steami-sample/examples/avance/duree-boucle/duree-boucle.ino

```

<EssayerExemple id="avance/duree-boucle" source="sample" />

Le croquis affiche la fréquence du processeur (`SystemCoreClock`), puis la somme des entiers de 0 à 9 999, 49 995 000, calculée sur 32 et sur 64 bits, avec la durée de chaque calcul en microsecondes. Les durées dépendent de la fréquence du processeur, leur rapport non : sur une V1c, la boucle sur 64 bits a pris environ un quart de temps de plus que la boucle sur 32 bits. Pour `n = 100000`, la somme, 4 999 950 000, dépasse le plus grand `uint32_t` : `somme32()` renvoie 704 982 704, sans erreur, alors que `somme64()` donne le bon résultat. Le mot-clé `volatile` sur `taille` force le croquis à lire `taille` au moment du calcul : sans lui, le compilateur, qui connaît la valeur, pourrait faire le calcul pendant la compilation, et la mesure ne vaudrait plus rien.

`micros()` compte les microsecondes depuis le démarrage, sur un `unsigned long` de 32 bits : il repasse à 0 après environ 71 minutes. La différence `micros() - debut` reste juste par-dessus ce passage, tant que la durée mesurée est plus courte.
