---
title: Un quiz des tables de multiplication
sidebar_position: 4
description: 'Deux réponses, A ou B, contre la montre.'
---

<!-- cspell:ignore activites projets -->

# Un quiz des tables de multiplication

Dix multiplications, deux réponses : A choisit celle de gauche, B celle de droite. L'arc autour de l'écran montre le temps qui reste.

![Écran rond de la carte : une multiplication, deux réponses notées A et B, et un arc jaune pour le temps](/img/software/micropython/projets/quiz-tables.webp)

```python file=.external/micropython-steami-sample/examples/projets/quiz-tables/main.py

```

La mauvaise réponse n'est pas prise au hasard : c'est la bonne, plus ou moins l'un des deux nombres. Pour 6 × 8, elle peut valoir 42, le résultat de 6 × 7. Elle ressemble donc à une vraie erreur.

**Défi** : ne réviser qu'une seule table, celle de 7 par exemple.

<details>
<summary>Une solution</summary>

Le premier nombre n'est plus tiré au sort. Le ranger dans une constante, en haut du programme, permet de changer de table facilement :

```python norun
TABLE = 7
```

```python norun
        a = TABLE
        b = randint(2, 9)
```

</details>

**Dossier** : <LienSample id="projets/quiz-tables" />.

**En Arduino** : [Un quiz des tables de multiplication](/docs/software/arduino/projets/jeux/quiz-tables).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
