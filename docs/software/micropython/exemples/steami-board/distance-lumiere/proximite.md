---
title: "Proximité"
sidebar_position: 2
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Proximité

<!-- ORIGINE steami-board.md#proximity : proximity -->
**Ce qu'on observe** : `Proximity sensor: VL53L1X`, puis deux fois par seconde une jauge de 20 caractères et la proximité, de 0 à 254, par exemple `[##############......] 180 near`. La main qui s'approche du capteur remplit la jauge ; `near` s'ajoute sous 100 mm. Sans cible, ou au-delà de 255 mm, la ligne est `[....................]   0`.

```python file=.external/micropython-steami-lib/lib/steami/examples/proximity.py

```

**Comment ça marche** : `Proximity` utilise le même VL53L1X que `Distance`, avec le même pilote partagé, sur les trois releases. `read()` renvoie 255 moins la distance en millimètres, et 0 à 255 mm et au-delà : la valeur augmente quand la main s'approche. Une distance de 0 mm comptant comme une absence de mesure, la plus grande valeur lue est 254. `read()` renvoie aussi 0 quand le capteur ne voit pas de cible ou ne répond pas. `value * GAUGE_WIDTH // 255` donne le nombre de `#` de la jauge.

`is_near()` refait une mesure et vaut `True` sous 100 mm ; `is_near(50)` change ce seuil. Voir aussi [Mesurer la proximité](/docs/software/micropython/capteurs/distance#mesurer-la-proximité).

L'exemple Arduino équivalent est [Proximity](/docs/software/arduino/exemples/steami-board/distance-lumiere/proximite) ; il écrit la valeur sans jauge, cinq fois par seconde.
