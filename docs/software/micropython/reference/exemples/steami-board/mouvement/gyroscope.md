---
title: 'Exemple gyroscope.py : gyroscope'
sidebar_position: 4
sidebar_label: 'Gyroscope'
description: 'Exemple gyroscope.py de la couche steami de MicroPython : lire la vitesse de rotation de la carte autour des trois axes.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple gyroscope.py : gyroscope

Exemple `gyroscope.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire cinq fois par seconde la vitesse de rotation de la carte autour des trois axes.

## Ce qu'on observe

La console écrit `Gyroscope: ISM330DL`, puis cinq fois par seconde la vitesse de rotation autour des trois axes, par exemple `x=0.3 y=-0.2 z=0.1 dps`. Au repos, les valeurs restent proches de 0. En faisant tourner la carte posée à plat sur la table, z s'écarte de 0, puis revient près de 0 dès que la carte s'arrête.

[![Carte immobile : les trois valeurs restent proches de 0. Tournée à plat sur la table, z s'écarte de 0.](/img/diagrams/exemple-gyroscope.svg)](pathname:///img/diagrams/exemple-gyroscope.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/gyroscope.py

```

## Comment ça marche

`Gyroscope` utilise le même ISM330DLC que `Accelerometer`, avec le même driver partagé. Un gyroscope mesure une vitesse de rotation, en degrés par seconde (`dps`), et non un angle : une carte immobile, même penchée, donne des valeurs proches de 0. La classe garde le réglage du driver, ±250 degrés par seconde à 104 mesures par seconde : une rotation plus rapide dépasse la plage du capteur. Aucune calibration n'est appliquée au gyroscope : au repos, les valeurs ne sont pas exactement 0.

## En Arduino

Le même exemple s'appelle [Gyroscope](../../../../../arduino/reference/exemples/steami-board/mouvement/gyroscope.md) dans la bibliothèque Arduino : `SteamiGyroscope` à la place de `Gyroscope`, les mêmes lignes dans la console.
