---
title: "Distance"
sidebar_position: 1
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Distance

<!-- ORIGINE steami-board.md#distance : distance -->
**Ce qu'on observe** : `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure.

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

**Comment ça marche** : `Distance` utilise le VL53L1X, présent sur les trois releases ; son `begin()` lance en plus les mesures du capteur. `read()` renvoie des millimètres, ou `-1` quand le capteur ne répond pas, quand il donne 0, ou quand sa mesure n'arrive pas après une seconde environ. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres. Si la seconde mesure manque, la ligne s'écrit avec `nan cm`.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Voir aussi [Distance](/docs/software/micropython/capteurs/distance).

L'exemple Arduino équivalent est [Distance](/docs/software/arduino/exemples/steami-board/distance-lumiere/distance).
