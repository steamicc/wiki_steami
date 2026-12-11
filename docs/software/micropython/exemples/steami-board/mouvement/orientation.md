---
title: "Orientation"
sidebar_position: 2
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Orientation

<!-- ORIGINE steami-board.md#orientation : orientation -->
**Ce qu'on observe** : `Accelerometer: ISM330DL`, puis une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Pendant une chute libre, `Falling!` s'écrit, plusieurs fois pour une même chute : laisser tomber la carte de quelques centimètres sur un coussin.

Si l'accéléromètre ne répond pas, l'exemple écrit `No accelerometer: no answer` et s'arrête.

```python file=.external/micropython-steami-lib/lib/steami/examples/orientation.py

```

**Comment ça marche** : `orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. Grâce à `last`, l'exemple n'écrit une ligne que quand le texte change.

`is_falling()` vaut `True` quand `strength()` passe sous 0,3 g : pendant une chute libre, l'accéléromètre ne mesure presque plus la pesanteur. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle mesure toutes les 10 ms pour ne pas la manquer, et une même chute écrit donc plusieurs lignes `Falling!`. `is_falling(0.5)` change le seuil. Voir aussi [Orientation et chute](/docs/software/micropython/capteurs/mouvement#orientation-et-chute).

Les exemples Arduino équivalents sont [Orientation](/docs/software/arduino/exemples/steami-board/mouvement/orientation) et [FreeFall](/docs/software/arduino/exemples/steami-board/mouvement/chute-libre), qui compte les chutes.
