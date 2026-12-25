---
title: 'Le capteur de distance Jacdac'
sidebar_label: 'Capteur de distance'
sidebar_position: 15
description: "Le module Jacdac Sonar Sensor sur la carte STeaMi en Arduino : mesurer la distance d'un objet avec des ultrasons."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur de distance Jacdac

Le module Sonar Sensor du Climate Action Kit de Forward Education mesure la distance de l'objet placé devant lui. L'un de ses deux cylindres envoie un son trop aigu pour être entendu, l'autre écoute l'écho : plus l'écho tarde, plus l'objet est loin.

<PhotosJacdac modules={['sonar-sensor']} />

## Le programme

Ce croquis affiche la distance deux fois par seconde. Viser une surface plane et dure, comme un livre : un tissu renvoie mal les ultrasons.

```cpp file=.external/arduino-steami/examples/JACDAC/SonarSensor/SonarSensor.ino

```

<EssayerExemple id="JACDAC/SonarSensor" />

## Comment ça marche

`distance()` renvoie la distance en centimètres.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                            | Rôle                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacSonarSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `distance()`                       | la distance de l'objet, en centimètres                                                                                                    |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

La carte a aussi son propre capteur de distance, qui utilise la lumière (voir [Mesurer une distance](../../explorer/distance/index.md)).

## Voir aussi

- [Radar de recul](./demos/radar.md) : des bips de plus en plus rapprochés.
