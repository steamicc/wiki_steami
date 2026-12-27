---
title: 'Le ruban de LED avec Jacdac'
sidebar_label: 'Ruban de LED'
sidebar_position: 11
description: 'Le module Jacdac RGB Strip sur la carte STeaMi en Arduino : allumer un ruban de LED pixel par pixel.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le ruban de LED avec Jacdac

![Trois personnages défilent en portant un long ruban de petites lampes aux couleurs de l'arc-en-ciel](/img/software/jacdac/jacdac-bande-banniere.webp)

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

## Essayer

[![La carte, le module RGB Strip et le module Power sont sur un même câble. Le ruban est sur le module RGB Strip, le chargeur sur le module Power. Un point bleu part de la première LED, avance d'une LED à chaque pas jusqu'à la dernière, puis tout s'éteint](/img/diagrams/module-bande.svg)](pathname:///img/diagrams/module-bande.svg)

1. Avant de brancher le chargeur et la carte, relier le ruban au bornier du module RGB Strip. Suivre les repères écrits à côté des vis, comme `5V` pour l'alimentation et `DIN` pour les données. Si un repère ne se lit pas, chercher dans la notice du module plutôt que deviner : un fil mal placé peut abîmer le ruban.
2. Brancher les modules RGB Strip et Power sur le connecteur Jacdac de la carte, et le chargeur sur le module Power. Puis lancer le croquis.
3. Suivre le point bleu. Il part de la première LED, du côté du module, et avance d'une LED à la fois. Il parcourt 10 LED en une seconde environ. À la fin, le ruban s'éteint.
4. Compter les LED du ruban. S'il y en a plus de 10, le point s'arrête avant le bout. Remplacer 10 par le bon nombre au début du croquis, puis le relancer. Le point va jusqu'à la dernière LED.
5. Changer la couleur : remplacer `0, 0, 255` par `255, 0, 0`, puis relancer. Le point est rouge.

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
