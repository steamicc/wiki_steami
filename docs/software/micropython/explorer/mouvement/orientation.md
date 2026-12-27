---
title: Orientation et chute
sidebar_position: 3
description: 'Savoir comment la carte est posée, détecter une chute libre.'
---

<!-- cspell:ignore activites projets -->

# Orientation et chute

![Le même personnage debout, couché sur le côté, la tête en bas, puis en train de tomber sur un coussin](/img/software/explorer/mouvement-orientation-banniere.webp)

Ce programme écrit dans la console la position de la carte chaque fois qu'elle change, et signale une chute.

```python file=.external/micropython-steami-lib/lib/steami/examples/orientation.py

```

## Essayer

Pour la position :

[![Six positions de la carte et le nom de chacune : BOTTOM_EDGE_DOWN, connecteur en bas ; TOP_EDGE_DOWN, tête en bas ; RIGHT_EDGE_DOWN et LEFT_EDGE_DOWN, sur un bord ; SCREEN_UP et SCREEN_DOWN, à plat](/img/diagrams/axes-carte.svg)](pathname:///img/diagrams/axes-carte.svg)

Pour la chute :

[![Carte dans la main : 1 g ; carte en chute : moins de 0,3 g, chute détectée ; carte sur le coussin : de nouveau 1 g](/img/diagrams/mouvement-orientation.svg)](pathname:///img/diagrams/mouvement-orientation.svg)

1. Lancer le programme, carte à plat, écran vers le haut : la console écrit `Accelerometer:` suivi du nom de la puce, puis `SCREEN_UP`.
2. Tourner lentement la carte et la poser sur chacun de ses bords : un nom s'écrit à chaque changement, avec souvent `MOVING` entre deux positions.
3. Laisser tomber la carte de quelques centimètres sur un coussin : la console écrit `Falling!`, souvent plusieurs fois pendant la même chute.

## Comment ça marche

Si l'accéléromètre ne répond pas au démarrage, l'exemple écrit `No accelerometer:` suivi de la cause et s'arrête.

`orientation()` dit quelle face de la carte est tournée vers le sol, sous forme de texte, d'après l'axe qui mesure plus de 0,75 g :

- `SCREEN_UP` : carte à plat, écran vers le haut ;
- `SCREEN_DOWN` : écran vers le bas ;
- `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN` : carte dressée sur l'un de ses quatre bords ;
- `MOVING` : aucun axe ne mesure plus de 0,75 g, quand la carte est inclinée entre deux positions ou secouée.

`is_falling()` vaut `True` pendant une chute libre : la carte qui tombe ne mesure presque plus la pesanteur, et `strength()` passe sous 0,3 g. `is_falling(0.5)` change ce seuil, en g. Une chute de 10 cm ne dure qu'environ 140 ms : la boucle doit mesurer souvent, ici toutes les 10 ms.

Si le capteur ne répond pas, `orientation()` renvoie un texte vide (`""`) et `is_falling()` renvoie `False`. L'exemple [`orientation.py`](/docs/software/micropython/reference/exemples/steami-board/mouvement/orientation) a aussi sa page parmi les exemples de la bibliothèque.
