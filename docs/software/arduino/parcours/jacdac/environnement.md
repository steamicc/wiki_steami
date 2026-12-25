---
title: "Le capteur de température et d'humidité Jacdac"
sidebar_label: 'Température et humidité'
sidebar_position: 7
description: "Le module Jacdac Env Sensor sur la carte STeaMi en Arduino : lire la température et l'humidité de l'air loin de la carte."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le capteur de température et d'humidité Jacdac

Le module Env Sensor du kit Jacdac B de KittenBot mesure la température et l'humidité de l'air. Au bout de son câble, il ne reçoit pas la chaleur de la carte, qui fausse les mesures de ses propres capteurs.

<PhotosJacdac modules={['env-sensor']} />

## Le programme

Ce croquis affiche la température et l'humidité toutes les deux secondes. Souffler doucement sur le module fait monter l'humidité.

```cpp file=.external/arduino-steami/examples/JACDAC/EnvSensor/EnvSensor.ino

```

<EssayerExemple id="JACDAC/EnvSensor" />

## Comment ça marche

`temperature()` renvoie des degrés Celsius et `humidity()` un pourcentage. Le module dort quand il vient d'être branché : la bibliothèque le réveille à la première lecture, qui dure alors environ 0,2 s.

## Méthodes

| Méthode                          | Rôle                                                                                                                                      |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacEnvSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `temperature()`                  | la température, en °C                                                                                                                     |
| `humidity()`                     | l'humidité relative, en pourcentage                                                                                                       |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Ventilation automatique](./demos/ventilation.md) : un relais met en marche un ventilateur quand il fait trop chaud ;
- [Thermomètre à aiguille](./demos/thermometre-aiguille.md) : un servomoteur montre la température.
