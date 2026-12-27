---
title: 'Exemple Gesture : gestes'
sidebar_position: 5
sidebar_label: 'Gestes'
description: "Exemple Gesture de la bibliothèque Arduino STeaMi : reconnaître la direction d'un geste de la main au-dessus du capteur sur les V1a et V1b."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Gesture : gestes

Exemple **Gesture** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire une ligne à chaque geste de la main reconnu au-dessus du capteur.

## Ce qu'on observe

Sur une V1a ou une V1b, la console écrit `Gesture sensor: APDS-9960`, puis une ligne à chaque geste reconnu quand une main balaie le capteur : `LEFT`, `RIGHT`, `UP` ou `DOWN`. Rien ne s'écrit tant qu'il n'y a pas de geste. Sur une V1c, la console écrit le message `E20` de `SteamiGesture`, puis `No gesture sensor: not on this board`, et plus rien ensuite.

[![V1a et V1b : la main balaie le capteur et chaque geste reconnu écrit LEFT, RIGHT, UP ou DOWN. Sur une V1c, sans capteur de gestes, la console le signale.](/img/diagrams/exemple-gestes.svg)](pathname:///img/diagrams/exemple-gestes.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Gesture/Gesture.ino

```

<EssayerExemple id="STEAMI_BOARD/Gesture" />

## Comment ça marche

`SteamiGesture` utilise le même APDS-9960 que les deux exemples précédents. `begin()` met en marche son mode gestes : le capteur éclaire en infrarouge et mesure la lumière renvoyée par la main sur quatre photodiodes, haut, bas, gauche et droite. Le driver compare l'équilibre haut-bas et gauche-droite au début et à la fin du passage de la main : la façon dont il change donne la direction.

Le driver connaît aussi `NEAR` et `FAR`, que cite le commentaire en tête de l'exemple, mais il ne les donne qu'après au moins douze lots de mesures où cet équilibre change à peine, séparés par une pause de 30 ms. Or `read(200)` lit sept lots au plus et remet ces compteurs à zéro à chaque appel : avec cet exemple, `NEAR` et `FAR` ne peuvent pas apparaître.

`read(200)` renvoie `NONE` tout de suite s'il n'y a pas de geste en cours, sans attendre qu'un geste commence ; sinon, il suit le geste pendant 200 ms au plus. La boucle l'appelle donc sans pause. Pendant qu'une main est suivie, la lumière et la couleur ne sont plus mesurées. Le décodage des gestes n'a pas encore été vérifié sur une carte (voir [Lumière, couleur et gestes](../../../../explorer/lumiere/index.md)).

## En MicroPython

Le même exemple s'appelle [Gesture](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/gestes.md) dans la couche `steami` de MicroPython : `Gesture` à la place de `SteamiGesture`, les mêmes messages sur une V1c, les mêmes gestes et la même limite de 200 ms.
