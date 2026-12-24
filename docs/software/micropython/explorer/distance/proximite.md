---
title: Détecter un objet proche
sidebar_position: 2
description: "Savoir si un objet est là, sans s'occuper de la distance."
---

<!-- cspell:ignore activites projets -->

# Détecter un objet proche

Ce programme dessine dans la console une jauge qui se remplit quand un objet s'approche, et écrit `near` quand il est tout près. Il ne donne pas de distance : il dit seulement si un objet est plus ou moins proche.

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

`Proximity` lit le capteur VL53L1X, comme `Distance` (voir [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer)), avec le même pilote partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

L'exemple affiche, deux fois par seconde, une jauge de 20 caractères suivie de la valeur, par exemple `[###############.....] 200 near` : chaque `#` représente un vingtième de 255, et le mot `near` apparaît quand une cible est à moins de 100 mm. Au démarrage, il écrit `Proximity sensor:` suivi du nom de la puce, ou `No proximity sensor:` suivi de la cause. Pour l'essayer, approcher une main de l'avant de la carte.

`is_near()` vaut `True` quand une cible est à moins de 100 mm ; `is_near(50)` change ce seuil, en millimètres. Il vaut `False` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `Distance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son pilote (voir [Lumière, couleur et gestes : avec le pilote du composant](/docs/software/micropython/explorer/lumiere/pilote)). L'exemple [`proximity.py`](/docs/software/micropython/reference/exemples/steami-board/distance-lumiere/proximite) a aussi sa page parmi les exemples de la bibliothèque.
