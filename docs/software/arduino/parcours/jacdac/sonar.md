---
title: 'Le capteur de distance Jacdac'
sidebar_label: 'Capteur de distance'
sidebar_position: 15
description: "Le module Jacdac Sonar Sensor sur la carte STeaMi en Arduino : mesurer la distance d'un objet avec des ultrasons."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur de distance Jacdac

![Une chauve-souris envoie des ondes vers un rocher ; un personnage tend l'oreille vers celles qui reviennent](/img/software/jacdac/jacdac-sonar-banniere.webp)

Le module Sonar Sensor du Climate Action Kit de Forward Education mesure la distance de l'objet placé devant lui. L'un de ses deux cylindres envoie un son trop aigu pour être entendu, l'autre écoute l'écho : plus l'écho tarde, plus l'objet est loin.

<PhotosJacdac modules={['sonar-sensor']} />

## Le programme

Ce croquis affiche la distance deux fois par seconde. Viser une surface plane et dure, comme un livre : un tissu renvoie mal les ultrasons.

```cpp file=.external/arduino-steami/examples/JACDAC/SonarSensor/SonarSensor.ino

```

<EssayerExemple id="JACDAC/SonarSensor" />

## Essayer

[![La carte et le capteur de distance sont reliés par un câble. Le son part vers un livre et son écho revient au capteur. Livre à 20, 50 puis 100 cm : la distance affichée est d'environ 20, 50 puis 100 cm](/img/diagrams/module-sonar.svg)](pathname:///img/diagrams/module-sonar.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le croquis. Poser le capteur au bord d'une table, tourné vers un espace vide.
2. Tenir un livre bien en face du capteur, à 20 cm mesurés avec une règle. Dans le moniteur série, la distance est d'environ 20 cm.
3. Reculer le livre à 50 cm, puis à 1 m. La distance affichée augmente avec lui, en sautant de quelques centimètres.
4. Laisser le livre à 50 cm et l'incliner. Le son repart de côté, et la distance affichée peut devenir fausse ou sauter d'une valeur à l'autre.
5. Remplacer le livre par un pull, à la même distance, et comparer les valeurs.

## Comment ça marche

`distance()` renvoie la distance en centimètres.

La valeur saute d'une lecture à l'autre, même sans rien bouger : de 42 à 54 cm pour une boîte posée à 50 cm. Pour une mesure plus stable, lire plusieurs fois et garder la valeur du milieu. Sans objet devant le capteur, ou juste après son branchement, la distance peut valoir plusieurs mètres.

La première lecture du croquis dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                            | Rôle                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacSonarSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `distance()`                       | la distance de l'objet, en centimètres                                                                                                    |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

La carte a aussi son propre capteur de distance, qui utilise la lumière (voir [Mesurer une distance](../../explorer/distance/index.md)).

## Voir aussi

- [Radar de recul](./demos/radar.md) : des bips de plus en plus rapprochés.
