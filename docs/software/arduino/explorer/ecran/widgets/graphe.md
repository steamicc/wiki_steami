---
title: Graphe
sidebar_position: 3
description: "Tracer la courbe des dernières mesures sur l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Graphe

`graph()` trace la courbe des dernières mesures. Ce programme montre la pression des 30 dernières secondes :

```cpp file=.external/arduino-steami-sample/examples/ecran/graphe/graphe.ino

```

<EssayerExemple id="ecran/graphe" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Pression en titre, 1003 au-dessus d'un graphe gradué de 950 à 1050 avec une courbe plate, BME280 en bas](/img/software/arduino/jumelles/ecran-graphe-v1c.webp)

</Release>
</ReleaseTabs>

`SteamiHistory<N>` garde les `N` dernières valeurs dans la mémoire du programme, sans allocation dynamique : 4 octets par valeur, plus 4. `add(v)` ajoute la plus récente ; une fois `N` valeurs gardées, chaque ajout fait oublier la plus ancienne. `size()` donne le nombre de valeurs gardées, `last()` la plus récente, `historique[0]` la plus ancienne, et `clear()` vide l'historique.

`graph(historique, min, max)` dessine un cadre, avec un axe à gauche et un axe en bas, les bornes `max` en haut et `min` en bas, à l'intérieur du cadre, et une ligne pointillée au milieu. La courbe va de la plus ancienne valeur, à gauche, à la plus récente, à droite : elle avance vers la gauche à chaque mesure. Une valeur `NAN` laisse un trou, et une valeur hors des bornes reste sur le bord du cadre. Tant que l'historique n'est pas plein, la courbe s'étale déjà sur toute la largeur ; avec moins de 2 valeurs, le cadre s'affiche sans courbe. `graph()` écrit aussi la partie entière de la dernière valeur au-dessus du cadre (`--` quand elle manque) : il ne faut pas y ajouter de `value()`. Un quatrième argument change la couleur de la courbe, et `graph(tableau, n, min, max)` trace de la même façon les `n` valeurs d'un tableau de `float`, la plus ancienne en premier.

Exemples à essayer : [ScreenGraph](../../../reference/exemples/steami-board/ecran/graphe.md), et la page Pression de [Une station météo](/docs/software/arduino/projets/instruments/weather-station).
