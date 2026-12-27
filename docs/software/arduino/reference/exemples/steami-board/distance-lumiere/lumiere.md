---
title: 'Exemple Light : lumière'
sidebar_position: 3
sidebar_label: 'Lumière'
description: "Exemple Light de la bibliothèque Arduino STeaMi : lire le niveau de lumière ambiante sur les V1a et V1b, et signaler l'absence de capteur sur une V1c."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Light : lumière

Exemple **Light** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire deux fois par seconde le niveau de lumière ambiante, et signaler dans la console la release qui n'a pas de capteur de lumière.

## Ce qu'on observe

Sur une V1a ou une V1b, la console écrit `Light sensor: APDS-9960`, puis deux fois par seconde un nombre, par exemple `light 152`, qui augmente sous une lampe et diminue quand on masque le capteur.

[![V1a et V1b : sous une lampe la console écrit light 152, capteur masqué light 9. Sur une V1c, sans capteur de lumière, elle le signale.](/img/diagrams/exemple-lumiere-arduino.svg)](pathname:///img/diagrams/exemple-lumiere-arduino.svg)

Sur une V1c, la console écrit `[STeaMi] SteamiLight: this STeaMi is a V1c, it has no light sensor (APDS-9960 is on V1a/V1b only). read() will return 0. (E20)`, puis `No light sensor: not on this board`, et ensuite `light 0` deux fois par seconde.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Light/Light.ino

```

<EssayerExemple id="STEAMI_BOARD/Light" />

## Comment ça marche

`SteamiLight` utilise l'[APDS-9960](/docs/hardware/main-components/sensors/apds9960) des V1a et V1b. `read()` renvoie le nombre brut de son canal « clair », une photodiode sans filtre de couleur : ce n'est pas une valeur en lux, mais il augmente avec la lumière reçue. Le premier `read()` met en marche la mesure de lumière et attend son premier résultat, une demi-seconde au plus.

Sur une V1c, `begin()` sait par la release que la fonction manque : il écrit le message `E20` sans chercher l'APDS-9960 sur le bus I²C. `read()` renvoie ensuite `0`, qu'on ne distingue pas de l'obscurité totale : pour les séparer, tester `isAvailable()`, ou `Steami.has(SteamiFunction::LIGHT)` (voir [Lumière, couleur et gestes](../../../../explorer/lumiere/index.md)).

## En MicroPython

Le même exemple s'appelle [Light](../../../../../micropython/reference/exemples/steami-board/distance-lumiere/lumiere.md) dans la couche `steami` de MicroPython : `Light` à la place de `SteamiLight`, le même message `E20` sur une V1c. La différence est que le programme MicroPython teste `is_available()` et s'arrête sur une V1c, au lieu de continuer à écrire `light 0`.
