---
title: 'Le vibreur Jacdac'
sidebar_label: 'Vibreur'
sidebar_position: 9
description: "Le module Jacdac Haptic Output sur la carte STeaMi en Arduino : faire vibrer le module, d'une durée et d'une force choisies."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le vibreur Jacdac

Le module Haptic Output du kit Jacdac B de KittenBot porte un petit moteur vibrant, comme un téléphone. Il donne une information par le toucher, sans regarder l'écran ni faire de bruit.

<PhotosJacdac modules={['haptic-output']} />

## Le programme

Ce croquis fait vibrer le module quatre fois, de plus en plus fort.

```cpp file=.external/arduino-steami/examples/JACDAC/Haptic/Haptic.ino

```

<EssayerExemple id="JACDAC/Haptic" />

## Comment ça marche

`vibrate(400, percent)` demande une vibration de 400 ms et rend la main tout de suite : le croquis continue pendant que le module vibre. Le `delay()` d'une seconde laisse donc un silence entre deux vibrations. `vibrate(0)` arrête une vibration en cours.

## Méthodes

| Méthode                       | Rôle                                                                                                                                      |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacHaptic haptic(number)` | l'objet du vibreur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `vibrate(ms, percent)`        | vibre pendant `ms` millisecondes, 10 secondes au plus, à la force `percent`, en pourcentage (100 si elle est omise)                       |
| `vibrate(0)`                  | arrête la vibration                                                                                                                       |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Dé à secouer](./demos/de.md) : le module vibre autant de fois que le dé a de points.
