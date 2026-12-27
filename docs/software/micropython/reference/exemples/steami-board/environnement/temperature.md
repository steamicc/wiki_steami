---
title: 'Exemple temperature.py : température'
sidebar_position: 1
sidebar_label: 'Température'
description: 'Exemple temperature.py de la couche steami de MicroPython : afficher la température de la carte, quel que soit le capteur qui la mesure.'
---

<!-- cspell:ignore celsius -->

# Exemple temperature.py : température

Exemple `temperature.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire la température de la carte une fois par seconde, avec le même programme quel que soit le capteur qui la mesure.

## Ce qu'on observe

La console écrit la ligne de la release, puis le capteur utilisé (`Temperature sensor: BME280` sur une V1c), puis la température une fois par seconde, par exemple `23.4 C`.

[![Carte au repos : 23.4 C. Un doigt posé sur le capteur, en haut à droite de l'écran : la valeur monte, par exemple 25.1 C.](/img/diagrams/exemple-temperature.svg)](pathname:///img/diagrams/exemple-temperature.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/temperature.py

```

## Comment ça marche

`Temperature` choisit le capteur de la carte : le [BME280](/docs/hardware/main-components/sensors/bme280) sur une V1c ; sur une V1a ou une V1b, le [WSEN-HIDS](/docs/hardware/main-components/sensors/wsen-hids), ou le [WSEN-PADS](/docs/hardware/main-components/sensors/wsen-pads) si le premier ne répond pas, puisque les deux mesurent aussi la température. Le reste du programme est le même sur toutes les cartes ; seul `chip()` dit quel composant a répondu.

`read()` renvoie des degrés Celsius, avec la calibration `tc` de la zone de configuration quand elle existe, ou `nan` quand la mesure manque : l'exemple n'écrit alors rien. `"{:.1f} C".format(celsius)` arrondit à un chiffre après le point.

Si aucun capteur ne répond, la console reçoit un message codé de `Temperature` : `E11` quand la release vient de la zone de configuration ou de `Steami.begin()`, `E10` sinon. L'exemple écrit ensuite `No temperature sensor: no answer`, puis plus rien.

Le détail de la classe est dans [Température, humidité, pression](../../../../explorer/environnement/index.md).

## En Arduino

Le même exemple s'appelle [Temperature](../../../../../arduino/reference/exemples/steami-board/environnement/temperature.md) dans la bibliothèque Arduino : `SteamiTemperature` à la place de `Temperature`, les mêmes lignes dans la console.
