---
title: Détecter les gestes
sidebar_position: 2
description: 'Une main qui passe à gauche, à droite, en haut ou en bas.'
---

<!-- cspell:ignore activites projets -->

# Détecter les gestes

![Une main ouverte, entourée de quatre flèches, entre deux personnages qui la regardent](/img/software/explorer/lumiere-gestes-banniere.webp)

Ce programme écrit dans la console le sens de chaque geste de la main au-dessus du capteur, lu avec `Gesture`. Il demande une V1a ou une V1b. Le sens des gestes n'a pas encore été vérifié sur une carte.

```python file=.external/micropython-steami-lib/lib/steami/examples/gesture.py

```

## Essayer

[![Main qui passe au-dessus du capteur : vers la gauche, LEFT ; vers la droite, RIGHT ; vers le haut, UP ; vers le bas, DOWN](/img/diagrams/lumiere-gestes.svg)](pathname:///img/diagrams/lumiere-gestes.svg)

1. Lancer le programme : la console écrit `Gesture sensor:` suivi du nom de la puce, ou `No gesture sensor:` suivi de la cause. Tenir la carte écran vers soi, connecteur en bas. Le capteur est au-dessus de l'écran, à droite.
2. Passer la main au-dessus du capteur vers la gauche : la console écrit `LEFT`. Vers la droite : `RIGHT`.
3. Passer la main vers le haut de la carte : `UP`. Vers le connecteur : `DOWN`.
4. Retirer la main : la console n'écrit plus rien.

## Comment ça marche

`NEAR` et `FAR` demandent une main immobile plus longtemps que les 200 ms de `read(200)` : ils n'apparaissent pas avec cet exemple ([détails](/docs/software/micropython/reference/exemples/steami-board/distance-lumiere/gestes)).

`read()` renvoie `Gesture.LEFT`, `RIGHT`, `UP`, `DOWN`, `NEAR`, `FAR` ou `Gesture.NONE`, qui sont des textes (`Gesture.LEFT == "LEFT"`) ; `Gesture.name(direction)` donne le nom d'une direction à afficher. `read(200)` lit le geste en cours pendant 200 ms au plus. S'il n'y a pas de main au-dessus du capteur, `read()` renvoie `Gesture.NONE` tout de suite : il n'attend pas qu'un geste commence. L'appeler donc à chaque tour de boucle. Sans délai, `read()` ne lit que ce que le capteur a déjà enregistré et peut couper un geste en cours.

`Gesture` met le capteur en détection de gestes : pendant qu'une main passe au-dessus, la lumière et la couleur ne sont plus mesurées, puis reprennent.

Sur une V1c, `begin()` affiche le message `E20` et renvoie `False`, sans chercher l'APDS-9960 sur le bus I²C, et `read()` renvoie `Gesture.NONE`. `Light` et `Color` se comportent de la même façon : elles renvoient alors `0` et `(0, 0, 0)`.
