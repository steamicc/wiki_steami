---
title: 'Exemple proximity.py : proximité'
sidebar_position: 2
sidebar_label: 'Proximité'
description: "Exemple proximity.py de la couche steami de MicroPython : afficher la proximité d'une main sous forme de jauge de 20 caractères."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple proximity.py : proximité

Exemple `proximity.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire deux fois par seconde une jauge et une valeur de proximité de 0 à 254, qui augmente quand une main s'approche du capteur.

## Ce qu'on observe

La console écrit `Proximity sensor: VL53L1X`, puis deux fois par seconde une jauge de 20 caractères et la proximité, de 0 à 254, par exemple `[##############......] 180 near`. La main qui s'approche du capteur remplit la jauge ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `[....................]   0`.

[![Rien devant la carte : la jauge est vide et la proximité vaut 0. La main à quelques centimètres : la jauge se remplit, la proximité vaut 180 et near s'ajoute.](/img/diagrams/exemple-proximite.svg)](pathname:///img/diagrams/exemple-proximite.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

## Comment ça marche

`Proximity` utilise le même VL53L1X que `Distance`, avec le même pilote partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà : la valeur augmente quand la main s'approche. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas. `value * GAUGE_WIDTH // 255` donne le nombre de `#` de la jauge.

`is_near()` refait une mesure et vaut `True` sous 100 mm ; `is_near(50)` change ce seuil. Voir aussi [Mesurer la proximité](/docs/software/micropython/explorer/distance/proximite).

## En Arduino

Le même exemple s'appelle [Proximity](../../../../../arduino/reference/exemples/steami-board/distance-lumiere/proximite.md) dans la bibliothèque Arduino : `SteamiProximity` à la place de `Proximity`. Il écrit la valeur sans jauge, cinq fois par seconde.
