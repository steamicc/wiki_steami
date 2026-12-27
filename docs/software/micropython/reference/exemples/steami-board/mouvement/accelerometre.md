---
title: 'Exemple accelerometer.py : accéléromètre'
sidebar_position: 1
sidebar_label: 'Accéléromètre'
description: "Exemple accelerometer.py de la couche steami de MicroPython : lire l'accélération de la carte sur trois axes, sa norme et détecter une secousse."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple accelerometer.py : accéléromètre

Exemple `accelerometer.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire cinq fois par seconde l'accélération de la carte sur les trois axes et sa norme, et signaler une secousse.

## Ce qu'on observe

La console écrit `Accelerometer: ISM330DL`, puis cinq fois par seconde l'accélération sur les trois axes et sa norme, par exemple `x=0.01 y=-0.02 z=-1.00 g, strength 1.00`. Carte posée à plat, écran vers le haut, z vaut environ −1 g ; en penchant la carte, cette valeur passe sur x ou y, mais la norme reste proche de 1 g. Une secousse franche ajoute `SHAKEN` en fin de ligne. Si le capteur ne répond pas, chaque ligne s'écrit avec `nan`.

[![À plat, écran vers le haut, z vaut environ −1 g. Debout, connecteur en bas, la même valeur passe sur x. Secouée, la norme dépasse 2 g et SHAKEN s'ajoute.](/img/diagrams/exemple-accelerometre.svg)](pathname:///img/diagrams/exemple-accelerometre.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/accelerometer.py

```

## Comment ça marche

`Accelerometer` utilise l'[ISM330DLC](/docs/hardware/main-components/sensors/ism330dlc), présent sur les trois releases. Un accéléromètre mesure aussi la pesanteur : au repos, il ne mesure qu'elle, 1 g, dans la direction du sol. C'est ce qui permet de connaître l'inclinaison de la carte.

`begin()` règle le capteur sur ±8 g, à 104 mesures par seconde. Sur la plage de ±2 g que le driver choisit seul, chaque axe plafonnerait à 2 g et une forte secousse serait en grande partie masquée : ±8 g laisse la place de la mesurer. `read()` renvoie les trois axes, `x, y, z = accelerometer.read()`, avec la calibration `ca` de la zone de configuration si elle existe. `strength()` refait une mesure et en calcule la norme, `√(x² + y² + z²)` ; `is_shaken()` en refait une troisième et vaut `True` au-dessus de 2 g. `SHAKEN` peut donc apparaître sur une ligne dont la norme affichée est inférieure à 2.

Le détail de la classe est dans [Mouvement](../../../../explorer/mouvement/index.md).

## En Arduino

Le même exemple s'appelle [Accelerometer](../../../../../arduino/reference/exemples/steami-board/mouvement/accelerometre.md) dans la bibliothèque Arduino : `SteamiAccelerometer` à la place de `Accelerometer`, `read()` renvoie un `SteamiVector`, `isShaken()` à la place de `is_shaken()`, les mêmes lignes dans la console.
