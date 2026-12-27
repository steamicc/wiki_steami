---
title: Accélération et vitesse de rotation
sidebar_position: 2
description: "Les trois axes de l'accéléromètre et du gyroscope."
---

<!-- cspell:ignore activites projets -->

# Accélération et vitesse de rotation

![Un personnage file sur une planche à roulettes ; un autre tourne sur un tabouret](/img/software/explorer/mouvement-acceleration-banniere.webp)

Ce programme écrit dans la console, cinq fois par seconde, l'accélération et la vitesse de rotation sur les trois axes, et `Secousse !` quand la carte est secouée. Le schéma des axes est sur la page [Mouvement](/docs/software/micropython/explorer/mouvement#les-axes-de-la-carte).

```python file=.external/micropython-steami-sample/examples/mouvement/imu/main.py

```

**Dossier** : <LienSample id="mouvement/imu" />.

## Essayer

[![À plat et immobile, z vaut -1 g ; debout, x vaut -1 g ; tournée à plat, la rotation autour de z change ; secouée, l'accélération dépasse 2 g](/img/diagrams/mouvement-acceleration.svg)](pathname:///img/diagrams/mouvement-acceleration.svg)

1. Poser la carte à plat, écran vers le haut : le troisième nombre de `a`, l'axe z, vaut environ −1 g, les deux autres et la rotation restent proches de 0.
2. Dresser la carte, connecteur en bas : le premier nombre, l'axe x, passe à environ −1 g et z revient vers 0.
3. Reposer la carte et la faire tourner à plat vers la droite : le troisième nombre de `rotation` devient positif. Vers la gauche, il devient négatif. Il revient vers 0 dès que la carte s'arrête.
4. Secouer fort la carte pendant quelques secondes : la console écrit `Secousse !`.

## Comment ça marche

`Accelerometer` donne l'accélération en g, et `Gyroscope` la vitesse de rotation autour de chaque axe, en degrés par seconde. `read()` renvoie les trois axes dans un `Vector` (`a.x`, `a.y` et `a.z`, ou `x, y, z = a`), et `x()`, `y()`, `z()` un seul axe.

`begin()` règle l'accéléromètre sur ±8 g, sinon une secousse de plus de 2 g ne serait jamais vue. `strength()` est la norme des trois axes, environ 1 g au repos ; `is_shaken()` vaut `True` quand elle dépasse 2 g, et `is_shaken(3)` change ce seuil. Chaque appel fait sa propre mesure : dans le programme, `is_shaken()` ne relit pas les valeurs affichées juste avant. Si le capteur ne répond pas, les lectures renvoient `nan` (trois `nan` pour `read()`), et `is_shaken()` renvoie `False`.
