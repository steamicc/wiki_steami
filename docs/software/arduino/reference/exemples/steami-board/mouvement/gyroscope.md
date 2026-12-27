---
title: 'Exemple Gyroscope : gyroscope'
sidebar_position: 4
sidebar_label: 'Gyroscope'
description: 'Exemple Gyroscope de la bibliothèque Arduino STeaMi : lire la vitesse de rotation de la carte autour des trois axes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Gyroscope : gyroscope

Exemple **Gyroscope** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire cinq fois par seconde la vitesse de rotation de la carte autour des trois axes.

## Ce qu'on observe

La console écrit `Gyroscope: ISM330DL`, puis cinq fois par seconde la vitesse de rotation autour des trois axes, par exemple `x=0.3 y=-0.2 z=0.1 dps`. Au repos, les valeurs restent proches de 0. En faisant tourner la carte posée à plat sur la table, z s'écarte de 0, puis revient près de 0 dès que la carte s'arrête.

[![Carte immobile : les trois valeurs restent proches de 0. Tournée à plat sur la table, z s'écarte de 0.](/img/diagrams/exemple-gyroscope.svg)](pathname:///img/diagrams/exemple-gyroscope.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Gyroscope/Gyroscope.ino

```

<EssayerExemple id="STEAMI_BOARD/Gyroscope" />

## Comment ça marche

`SteamiGyroscope` utilise le même ISM330DLC que `SteamiAccelerometer`. Un gyroscope mesure une vitesse de rotation, en degrés par seconde (`dps`), et non un angle : une carte immobile, même penchée, donne des valeurs proches de 0. La classe garde le réglage du driver, ±250 degrés par seconde à 104 mesures par seconde : une rotation plus rapide dépasse la plage du capteur. Aucune calibration n'est appliquée au gyroscope : au repos, les valeurs ne sont pas exactement 0.

## En MicroPython

Le même exemple s'appelle [Gyroscope](../../../../../micropython/reference/exemples/steami-board/mouvement/gyroscope.md) dans la couche `steami` de MicroPython : `Gyroscope` à la place de `SteamiGyroscope`, les mêmes lignes dans la console.
