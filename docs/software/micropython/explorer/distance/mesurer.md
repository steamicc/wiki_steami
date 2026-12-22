---
title: Mesurer la distance
sidebar_position: 1
description: "La distance de l'objet le plus proche, en millimètres ou en centimètres."
---

<!-- cspell:ignore activites projets -->

# Mesurer la distance

Ce programme écrit dans la console, chaque seconde, la distance de l'objet le plus proche. Approcher puis éloigner une main de l'avant de la carte pour voir la valeur changer.

```python file=.external/micropython-steami-lib/lib/steami/examples/distance.py

```

Le VL53L1X mesure la distance de l'objet le plus proche en face de lui. `read()` donne la distance en millimètres, et `cm()` en centimètres. `read()` renvoie `-1`, et `cm()` renvoie `nan`, quand le capteur ne répond pas, ne donne pas de résultat ou déclare la mesure non valable, en particulier quand rien n'est à portée. L'exemple affiche la distance, par exemple `250 mm (25.0 cm)`, ou `no result` quand `read()` renvoie `-1` ; au démarrage, il écrit `Distance sensor:` suivi du nom de la puce, ou `No distance sensor:` suivi de la cause. Une vraie distance de 0 mm se lit aussi `-1`.
