---
title: "Le capteur d'humidité du sol Jacdac"
sidebar_label: 'Humidité du sol'
sidebar_position: 13
description: "Le module Jacdac Moisture Sensor sur la carte STeaMi en Arduino : mesurer l'humidité de la terre d'un pot."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur d'humidité du sol Jacdac

Le module Moisture Sensor du Climate Action Kit de Forward Education se plante dans la terre d'un pot et mesure son humidité.

<PhotosJacdac modules={['moisture-sensor']} />

:::warning Garder les composants au sec

Seule la lame va dans la terre ou dans l'eau, jusqu'au trait marqué « max ». Le haut du module et la carte restent au sec.

:::

## Le programme

Ce croquis affiche l'humidité du sol chaque seconde. Tremper la lame dans un verre d'eau, sans dépasser le trait, fait monter la valeur.

```cpp file=.external/arduino-steami/examples/JACDAC/MoistureSensor/MoistureSensor.ino

```

<EssayerExemple id="JACDAC/MoistureSensor" />

## Comment ça marche

`moisture()` renvoie un nombre de 0 (sec) à 100 (mouillé). C'est l'échelle du capteur, pas la quantité d'eau contenue dans la terre : deux terres différentes ne donnent pas la même valeur. Comparer des mesures faites dans le même pot.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                               | Rôle                                                                                                                                      |
| ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacMoistureSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `moisture()`                          | l'humidité du sol, de 0 (sec) à 100 (mouillé)                                                                                             |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Plante qui a soif](./demos/plante.md) : un visage dit quand arroser.
