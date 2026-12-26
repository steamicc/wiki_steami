---
title: 'Le capteur de distance Jacdac'
sidebar_label: 'Capteur de distance'
sidebar_position: 15
description: "Le module Jacdac Sonar Sensor sur la carte STeaMi en MicroPython : mesurer la distance d'un objet avec des ultrasons."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur de distance Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Sonar Sensor du Climate Action Kit de Forward Education mesure la distance de l'objet placé devant lui. L'un de ses deux cylindres envoie un son trop aigu pour être entendu, l'autre écoute l'écho : plus l'écho tarde, plus l'objet est loin.

<PhotosJacdac modules={['sonar-sensor']} />

## Le programme

Ce programme affiche la distance deux fois par seconde. Viser une surface plane et dure, comme un livre : un tissu renvoie mal les ultrasons.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-sonar/main.py

```

**Dossier** : <LienSample id="communication/jacdac-sonar" />.

## Comment ça marche

`distance()` renvoie la distance en centimètres.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                 | Rôle                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `SonarSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `distance()`            | la distance de l'objet, en centimètres                                                                                                    |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

La carte a aussi son propre capteur de distance, qui utilise la lumière (voir [Mesurer une distance](../../explorer/distance/index.md)).

## Voir aussi

- [Radar de recul](./demos/radar.md) : des bips de plus en plus rapprochés.
