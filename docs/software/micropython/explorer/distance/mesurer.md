---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

<!-- cspell:ignore activites projets -->

# Mesurer la distance

![Un personnage éclaire un mur avec une lampe ; la lumière fait l'aller-retour pendant qu'un autre tient un mètre ruban](/img/software/explorer/distance-mesurer-banniere.webp)

Ce programme écrit dans la console, chaque seconde, la distance de l'objet le plus proche.

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

## Essayer

[![Carte à plat et main au-dessus du capteur : à 25 cm, 250 mm ; à 10 cm, 100 mm ; rien à portée, -1, pas de mesure](/img/diagrams/distance-mesurer.svg)](pathname:///img/diagrams/distance-mesurer.svg)

1. Lancer le programme : la console écrit `Distance sensor:` suivi du nom de la puce, ou `No distance sensor:` suivi de la cause si le capteur ne répond pas.
2. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Placer une main à environ 25 cm au-dessus : la console écrit par exemple `250 mm (25.0 cm)`.
3. Descendre la main à environ 10 cm : la valeur baisse, vers `100 mm (10.0 cm)`.
4. Retirer la main : le capteur mesure alors l'objet suivant, par exemple le plafond. Si rien n'est à portée, la console écrit `no result`.

## Comment ça marche

Le VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `nan`, quand le capteur ne répond pas, ne donne pas de résultat ou déclare la mesure non valable, en particulier quand rien n'est à portée. L'exemple écrit `no result` quand `read()` renvoie `-1`. Une vraie distance de 0 mm se lit aussi `-1`.
