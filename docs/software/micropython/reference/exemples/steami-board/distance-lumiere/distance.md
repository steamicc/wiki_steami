---
title: 'Exemple distance.py : distance'
sidebar_position: 1
sidebar_label: 'Distance'
description: 'Exemple distance.py de la couche steami de MicroPython : écrire chaque seconde la distance mesurée par le capteur de la carte, en millimètres et en centimètres.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple distance.py : distance

Exemple `distance.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire une fois par seconde la distance de l'obstacle le plus proche, en millimètres et en centimètres, avec le même programme sur les trois releases.

## Ce qu'on observe

La console écrit `Distance sensor: VL53L1X`, puis une distance chaque seconde, par exemple `182 mm (18.2 cm)`. La main qui s'approche du capteur, sur le bord de la partie ronde à droite de l'écran, fait baisser la valeur. `no result` s'affiche quand le capteur ne donne pas de mesure.

[![La carte est à plat sur la table. La main à 45 cm au-dessus : la console écrit 450 mm (45.0 cm). La main plus près : 182 mm (18.2 cm).](/img/diagrams/exemple-distance.svg)](pathname:///img/diagrams/exemple-distance.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

## Comment ça marche

`Distance` utilise le VL53L1X, présent sur les trois releases ; son `begin()` lance en plus les mesures du capteur. `read()` renvoie des millimètres, ou `-1` quand le capteur ne répond pas, quand il donne 0, ou quand sa mesure n'arrive pas après une seconde environ. `cm()` divise par 10 le résultat d'un nouveau `read()` : les deux nombres d'une ligne viennent de deux mesures successives et peuvent différer de quelques millimètres. Si la seconde mesure manque, la ligne s'écrit avec `nan cm`.

Quand rien n'est à portée, le capteur déclare la mesure non valable et `read()` renvoie `-1`. Le détail de la classe est dans [Distance](../../../../explorer/distance/index.md).

## En Arduino

Le même exemple s'appelle [Distance](../../../../../arduino/reference/exemples/steami-board/distance-lumiere/distance.md) dans la bibliothèque Arduino : `SteamiDistance` à la place de `Distance`, les mêmes lignes dans la console.
