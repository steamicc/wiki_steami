---
title: Orientation et chute
sidebar_position: 3
description: 'Savoir comment la carte est posée, détecter une chute libre.'
---

<!-- cspell:ignore activites projets -->

# Orientation et chute

Ce programme écrit dans la console la position de la carte chaque fois qu'elle change, et signale une chute. Tourner la carte lentement pour voir les noms défiler.

```python file=.external/micropython-steami-lib/lib/steami/examples/orientation.py

```

Au démarrage, l'exemple écrit `Accelerometer:` suivi du nom de la puce ; si l'accéléromètre ne répond pas, il écrit `No accelerometer:` suivi de la cause et s'arrête. Il affiche ensuite le nom de l'orientation à chaque changement, et `Falling!` pendant une chute.

`orientation()` dit quelle face de la carte est tournée vers le sol, sous forme de texte, d'après l'axe qui mesure plus de 0,75 g :

- `SCREEN_UP` : carte à plat, écran vers le haut ;
- `SCREEN_DOWN` : écran vers le bas ;
- `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN` : carte dressée sur l'un de ses quatre bords ;
- `MOVING` : aucun axe ne mesure plus de 0,75 g, quand la carte est inclinée entre deux positions ou secouée.

`is_falling()` vaut `True` pendant une chute libre : la carte qui tombe ne mesure presque plus la pesanteur, et `strength()` passe sous 0,3 g. `is_falling(0.5)` change ce seuil, en g. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle doit mesurer souvent, ici toutes les 10 ms. Pour essayer, laisser tomber la carte de quelques centimètres sur un coussin.

Si le capteur ne répond pas, `orientation()` renvoie un texte vide (`""`) et `is_falling()` renvoie `False`. L'exemple [`orientation.py`](/docs/software/micropython/reference/exemples/steami-board/mouvement/orientation) a aussi sa page parmi les exemples de la bibliothèque.
