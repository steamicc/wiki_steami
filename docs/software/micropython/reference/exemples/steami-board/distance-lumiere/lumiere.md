---
title: 'Exemple light.py : lumière'
sidebar_position: 3
sidebar_label: 'Lumière'
description: "Exemple light.py de la couche steami de MicroPython : lire le niveau de lumière ambiante sur les V1a et V1b, et s'arrêter proprement sur une V1c qui n'a pas de capteur de lumière."
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple light.py : lumière

Exemple `light.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire deux fois par seconde le niveau de lumière ambiante, et s'arrêter avec un message clair sur la release qui n'a pas de capteur de lumière.

## Ce qu'on observe

Sur une V1a ou une V1b seulement, la console écrit `Light sensor: APDS-9960`, puis deux fois par seconde un nombre, par exemple `light 152`, qui augmente sous une lampe et diminue quand on masque le capteur.

[![V1a et V1b : sous une lampe la console écrit light 152, capteur masqué light 9. Sur une V1c, sans capteur de lumière, elle le signale.](/img/diagrams/exemple-lumiere.svg)](pathname:///img/diagrams/exemple-lumiere.svg)

Sur une V1c, la console écrit `[STeaMi] Light: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)`, puis `No light sensor: not on this board`, et le programme s'arrête.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/light.py

```

## Comment ça marche

`Light` utilise l'[APDS-9960](/docs/hardware/main-components/sensors/apds9960) des V1a et V1b. `read()` renvoie le nombre brut de son canal « clair », une photodiode sans filtre de couleur : ce n'est pas une valeur en lux, mais il augmente avec la lumière reçue. Le premier `read()` met en marche la mesure de lumière et attend son premier résultat, une demi-seconde au plus.

L'exemple ne teste pas ce que renvoie `begin()`, mais `is_available()`, qui dit la même chose. Sans capteur, il arrête le programme avec `raise SystemExit`. Sur une V1c, `begin()` sait par la release que la fonction manque : il écrit le message `E20` sans chercher l'APDS-9960 sur le bus I²C. `read()` renverrait ensuite `0`, qu'on ne distingue pas de l'obscurité totale : d'où ce test. `Steami.has(Function.LIGHT)` le dit aussi, sans message (voir [Lumière, couleur et gestes](../../../../explorer/lumiere/index.md)).

## En Arduino

Le même exemple s'appelle [Light](../../../../../arduino/reference/exemples/steami-board/distance-lumiere/lumiere.md) dans la bibliothèque Arduino : `SteamiLight` à la place de `Light`, le même message `E20` sur une V1c. La différence est que le croquis ne s'arrête pas : sur une V1c, il continue d'écrire `light 0`.
