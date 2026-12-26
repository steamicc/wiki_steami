---
title: Détecter un objet proche
sidebar_position: 2
description: "Savoir si un objet est là, sans s'occuper de la distance."
---

<!-- cspell:ignore activites projets -->

# Détecter un objet proche

![Une porte coulissante s'ouvre devant un personnage qui arrive ; un autre lit sur un banc, plus loin](/img/software/explorer/distance-proximite-banniere.webp)

Ce programme dessine dans la console une jauge qui se remplit quand un objet s'approche, et écrit `near` quand il est tout près. Il ne donne pas de distance : il dit seulement si un objet est plus ou moins proche.

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

## Essayer

[![Main au-dessus du capteur : à plus de 25,5 cm, valeur 0 ; à 15 cm, valeur 105 ; à 5 cm, sous le seuil de 10 cm, valeur 205 et le mot near](/img/diagrams/distance-proximite.svg)](pathname:///img/diagrams/distance-proximite.svg)

1. Lancer le programme : la console écrit `Proximity sensor:` suivi du nom de la puce, ou `No proximity sensor:` suivi de la cause si le capteur ne répond pas.
2. Poser la carte à plat, écran vers le haut. Le capteur est juste à droite de l'écran. Sans rien au-dessus, la jauge est vide et la valeur est 0 : `[....................]   0`.
3. Placer une main à environ 15 cm : la jauge se remplit, par exemple `[########............] 105`.
4. Descendre la main sous 10 cm : le mot `near` apparaît, par exemple `[################....] 205 near` à 5 cm.

## Comment ça marche

`Proximity` lit le capteur VL53L1X, comme `Distance` (voir [Mesurer la distance](/docs/software/micropython/explorer/distance/mesurer)), avec le même pilote partagé, sur les trois releases. `read()` donne un nombre de 0 à 255 qui augmente quand un objet s'approche : 255 moins la distance en millimètres, et 0 à 255 mm et au-delà. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254, à 1 mm. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas.

L'exemple affiche, deux fois par seconde, une jauge de 20 caractères suivie de la valeur : chaque `#` représente un vingtième de 255.

`is_near()` vaut `True` quand une cible est à moins de 100 mm ; `is_near(50)` change ce seuil, en millimètres. Il vaut `False` quand le capteur ne voit pas de cible ou ne répond pas. Comme pour `Distance`, chaque appel fait sa propre mesure : la valeur affichée et le mot `near` viennent de deux mesures.

Sur la V1a et la V1b, l'APDS-9960 mesure lui aussi une proximité, par la lumière infrarouge renvoyée : elle se lit avec son pilote (voir [Lumière, couleur et gestes : avec le pilote du composant](/docs/software/micropython/explorer/lumiere/pilote)). L'exemple [`proximity.py`](/docs/software/micropython/reference/exemples/steami-board/distance-lumiere/proximite) a aussi sa page parmi les exemples de la bibliothèque.
