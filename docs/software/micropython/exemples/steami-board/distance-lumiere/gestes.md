---
title: 'Gestes'
sidebar_position: 5
description: "Exemple gesture.py de la couche steami de MicroPython : reconnaître le geste d'une main au-dessus du capteur sur les V1a et V1b."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Gestes

Exemple `gesture.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire une ligne à chaque geste de la main reconnu au-dessus du capteur, balayage ou main immobile.

## Ce qu'on observe

Sur une V1a ou une V1b seulement, la console écrit `Gesture sensor: APDS-9960`, puis une ligne à chaque geste reconnu quand une main passe au-dessus du capteur : `LEFT`, `RIGHT`, `UP` ou `DOWN` pour une main qui balaie, `NEAR` ou `FAR` pour une main qui reste un moment au-dessus du capteur. Rien ne s'écrit tant qu'il n'y a pas de geste. Sur une V1c, la console écrit le message `E20` de `Gesture`, puis `No gesture sensor: not on this board`, et le programme s'arrête.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/gesture.py

```

## Comment ça marche

`Gesture` utilise le même APDS-9960 que les deux exemples précédents. `begin()` met en marche son mode gestes : le capteur éclaire en infrarouge et mesure la lumière renvoyée par la main sur quatre photodiodes, haut, bas, gauche et droite. Le driver compare l'équilibre haut-bas et gauche-droite au début et à la fin du passage de la main : la façon dont il change donne la direction. Il ne donne `NEAR` ou `FAR` qu'après au moins douze lots de mesures où cet équilibre change à peine, séparés par une pause de 30 ms : la main doit rester au-dessus du capteur, presque immobile.

`read(200)` renvoie `Gesture.NONE` tout de suite s'il n'y a pas de geste en cours, sans attendre qu'un geste commence ; sinon, il suit le geste et le décode. Le délai de 200 ms limite ses nouvelles tentatives, mais un décodage peut durer plus longtemps tant qu'une main reste au-dessus du capteur. La boucle l'appelle donc presque sans pause : `sleep(0.01)` évite seulement d'occuper le bus I²C sans arrêt. Les directions sont des textes (`Gesture.LEFT == "LEFT"`), et `Gesture.name()` renvoie ce texte. Pendant qu'une main est suivie, la lumière et la couleur ne sont plus mesurées. Les gestes n'ont pas été essayés sur une carte pour cette page : la V1c n'a pas d'APDS-9960 (voir [Lumière, couleur et gestes](../../../capteurs/lumiere.md)).

## En Arduino

Le même exemple s'appelle [Gesture](../../../../arduino/exemples/steami-board/distance-lumiere/gestes.md) dans la bibliothèque Arduino : `SteamiGesture` à la place de `Gesture`. Le croquis ne reconnaît que `LEFT`, `RIGHT`, `UP` et `DOWN` ; l'explication est sur la page Arduino.
