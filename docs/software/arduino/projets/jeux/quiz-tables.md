---
title: Un quiz des tables de multiplication
sidebar_position: 4
description: 'Deux réponses, A ou B, contre la montre.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Un quiz des tables de multiplication

Dix multiplications, deux réponses : A choisit celle de gauche, B celle de droite. L'arc autour de l'écran montre le temps qui reste.

![Écran rond de la carte : une multiplication, deux réponses notées A et B, et un arc jaune pour le temps](/img/software/micropython/projets/quiz-tables.webp)

```cpp file=.external/arduino-steami-sample/examples/projets/quiz-tables/quiz-tables.ino

```

<EssayerExemple id="projets/quiz-tables" source="sample" />

La mauvaise réponse n'est pas prise au hasard : c'est la bonne, plus ou moins l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, le résultat de 6 × 7. Elle ressemble donc à une vraie erreur.

**Défi** : ne réviser qu'une seule table, celle de 7 par exemple.

<details>
<summary>Une solution</summary>

Le premier nombre n'est plus tiré au sort. Le ranger dans une constante, en haut du croquis, permet de changer de table facilement :

```cpp norun
const int TABLE = 7;
```

Puis, dans `inventer()` :

```cpp norun
  int a = TABLE;
```

</details>

**En MicroPython** : [Un quiz des tables de multiplication](/docs/software/micropython/projets/jeux/quiz-tables).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
