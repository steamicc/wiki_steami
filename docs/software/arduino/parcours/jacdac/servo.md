---
title: 'Les servomoteurs avec Jacdac'
sidebar_label: 'Servomoteurs'
sidebar_position: 10
description: 'Le module Jacdac Servo sur la carte STeaMi en Arduino : placer un ou deux servomoteurs à un angle choisi.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Les servomoteurs avec Jacdac

Le module Servo du kit Jacdac B de KittenBot commande deux servomoteurs, branchés sur ses connecteurs à trois broches. Un servomoteur tourne jusqu'à l'angle demandé et s'y maintient.

<PhotosJacdac modules={['servo']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, le moniteur série affiche une ligne `J05`.

:::

## Le programme

Ce croquis place le servomoteur de la sortie 1 à 0, 90, 180 puis 90 degrés, trois fois.

```cpp file=.external/arduino-steami/examples/JACDAC/Servo/Servo.ino

```

<EssayerExemple id="JACDAC/Servo" />

## Comment ça marche

`JacdacServo servo(0, 1);` crée l'objet du servomoteur branché sur la sortie 1 du premier module Servo. Pour la seconde sortie, créer un autre objet : `JacdacServo servo2(0, 2);`. `setAngle()` n'attend pas que le bras soit arrivé : le `delay()` d'une seconde lui en laisse le temps.

## Méthodes

| Méthode                             | Rôle                                                                                                                                                                             |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacServo servo(number, output)` | l'objet d'un servomoteur ; `output` est la sortie, 1 ou 2 ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `setAngle(angle)`                   | tourne jusqu'à cet angle, en degrés                                                                                                                                              |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Thermomètre à aiguille](./demos/thermometre-aiguille.md) : un servomoteur sert d'aiguille.
