---
title: 'Exemple orientation.py : orientation'
sidebar_position: 2
sidebar_label: 'Orientation'
description: 'Exemple orientation.py de la couche steami de MicroPython : écrire la face ou le bord de la carte tourné vers le sol et signaler une chute libre.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple orientation.py : orientation

Exemple `orientation.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire la face ou le bord de la carte tourné vers le sol chaque fois que l'orientation change, et signaler une chute libre.

## Ce qu'on observe

La console écrit `Accelerometer: ISM330DL`, puis une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Pendant une chute libre, `Falling!` s'écrit, plusieurs fois pour une même chute : laisser tomber la carte de quelques centimètres sur un coussin.

[![Les six positions de la carte : debout connecteur en bas, BOTTOM_EDGE_DOWN ; tête en bas, TOP_EDGE_DOWN ; sur le bord droit, RIGHT_EDGE_DOWN ; sur le bord gauche, LEFT_EDGE_DOWN ; à plat écran vers le haut, SCREEN_UP ; à plat écran vers le bas, SCREEN_DOWN](/img/diagrams/axes-carte.svg)](pathname:///img/diagrams/axes-carte.svg)

Si l'accéléromètre ne répond pas, l'exemple écrit `No accelerometer: no answer` et s'arrête.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/orientation.py

```

## Comment ça marche

`orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. Grâce à `last`, l'exemple n'écrit une ligne que quand le texte change.

`is_falling()` vaut `True` quand `strength()` passe sous 0,3 g : pendant une chute libre, l'accéléromètre ne mesure presque plus la pesanteur. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 10 ms pour ne pas la manquer, et une même chute écrit donc plusieurs lignes `Falling!`. `is_falling(0.5)` change le seuil.

Le détail est dans [Orientation et chute](/docs/software/micropython/explorer/mouvement/orientation).

## En Arduino

L'exemple s'appelle [Orientation](../../../../../arduino/reference/exemples/steami-board/mouvement/orientation.md) dans la bibliothèque Arduino : `SteamiAccelerometer` à la place de `Accelerometer`. La chute libre y a son propre exemple, [Chute libre](../../../../../arduino/reference/exemples/steami-board/mouvement/chute-libre.md) (`FreeFall`), qui compte les chutes.
