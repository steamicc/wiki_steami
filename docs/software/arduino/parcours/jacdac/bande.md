---
title: 'Le ruban de LED avec Jacdac'
sidebar_label: 'Ruban de LED'
sidebar_position: 11
description: 'Le module Jacdac RGB Strip sur la carte STeaMi en Arduino : allumer un ruban de LED pixel par pixel.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le ruban de LED avec Jacdac

Le module RGB Strip du kit Jacdac B de KittenBot commande un ruban de LED de couleur, branché sur son bornier à trois vis. Le ruban se programme comme l'[anneau de LED](./anneau.md), avec les mêmes méthodes.

<PhotosJacdac modules={['rgb-strip']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, le moniteur série affiche une ligne `J05`.

:::

## Le programme

Ce croquis fait courir un point bleu le long du ruban, puis l'éteint. Mettre dans `LENGTH` le nombre de LED du ruban, 75 au plus.

```cpp file=.external/arduino-steami/examples/JACDAC/RgbStrip/RgbStrip.ino

```

<EssayerExemple id="JACDAC/RgbStrip" />

## Comment ça marche

`JacdacRgbStrip strip(0, LENGTH);` donne au module le nombre de LED du ruban. `setPixel()` prépare une LED sans l'allumer ; `show()` envoie tout le ruban d'un coup. À chaque pas, le croquis allume une LED et éteint la précédente.

Le ruban démarre à environ 10 % de luminosité, et la bibliothèque plafonne son courant. `setBrightness()` change la luminosité.

## Méthodes

| Méthode                                | Rôle                                                                                                                                                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacRgbStrip strip(number, length)` | l'objet du ruban ; `length` est son nombre de LED, 75 au plus ; sans lui, le module garde son réglage ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `fill(r, g, b)`                        | allume tout le ruban d'une couleur                                                                                                                                                                                           |
| `setPixel(i, r, g, b)`                 | prépare la LED `i`, la première est la 0                                                                                                                                                                                     |
| `show()`                               | envoie les LED préparées                                                                                                                                                                                                     |
| `clear()`                              | éteint le ruban                                                                                                                                                                                                              |
| `setBrightness(percent)`               | la luminosité, en pourcentage                                                                                                                                                                                                |
| `numPixels()`                          | le nombre de LED                                                                                                                                                                                                             |

Une couleur est donnée par trois nombres, rouge, vert et bleu, de 0 à 255.

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Anneau de LED](./anneau.md) : les mêmes méthodes, avec huit LED.
