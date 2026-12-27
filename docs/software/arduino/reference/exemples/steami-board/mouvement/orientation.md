---
title: 'Exemple Orientation : orientation'
sidebar_position: 2
sidebar_label: 'Orientation'
description: "Exemple Orientation de la bibliothèque Arduino STeaMi : écrire la face ou le bord de la carte tourné vers le sol chaque fois que l'orientation change."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Orientation : orientation

Exemple **Orientation** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire la face ou le bord de la carte tourné vers le sol chaque fois que l'orientation change.

## Ce qu'on observe

La console écrit une ligne chaque fois que l'orientation de la carte change. Posée à plat, écran vers le haut, la carte écrit `SCREEN_UP` ; retournée, `SCREEN_DOWN` ; dressée sur un bord, `TOP_EDGE_DOWN`, `BOTTOM_EDGE_DOWN`, `LEFT_EDGE_DOWN` ou `RIGHT_EDGE_DOWN`. Entre deux positions, ou secouée, elle écrit `MOVING`. Tourner la carte lentement.

[![Les six positions de la carte : debout connecteur en bas, BOTTOM_EDGE_DOWN ; tête en bas, TOP_EDGE_DOWN ; sur le bord droit, RIGHT_EDGE_DOWN ; sur le bord gauche, LEFT_EDGE_DOWN ; à plat écran vers le haut, SCREEN_UP ; à plat écran vers le bas, SCREEN_DOWN](/img/diagrams/axes-carte.svg)](pathname:///img/diagrams/axes-carte.svg)

Si l'accéléromètre ne répond pas, la console écrit `No accelerometer: no answer` après le message `E10`, et plus rien ensuite : `orientation()` renvoie alors un texte vide, égal au texte de départ.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Orientation/Orientation.ino

```

<EssayerExemple id="STEAMI_BOARD/Orientation" />

## Comment ça marche

`orientation()` cherche un axe qui mesure plus de 0,75 g, c'est-à-dire la direction de la pesanteur, et renvoie la face ou le bord de la carte tourné vers le sol, sous forme de texte. Aucun axe ne dépasse 0,75 g quand la carte est inclinée entre deux positions ou secouée : `MOVING`. La boucle compare le texte au précédent avec `strcmp()` et n'écrit une ligne que quand il change. Garder le pointeur `last` est sûr : les textes renvoyés sont des constantes du driver.

Le détail est dans [Orientation et chute](/docs/software/arduino/explorer/mouvement/orientation).

## En MicroPython

Le même exemple s'appelle [Orientation](../../../../../micropython/reference/exemples/steami-board/mouvement/orientation.md) dans la couche `steami` de MicroPython : `Accelerometer` à la place de `SteamiAccelerometer`. Il y signale aussi la chute libre (`Falling!`), alors qu'en Arduino la chute a son propre exemple, [Chute libre](./chute-libre.md).
