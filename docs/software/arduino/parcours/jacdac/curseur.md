---
title: 'Le curseur Jacdac'
sidebar_label: 'Curseur'
sidebar_position: 4
description: 'Le module Jacdac Slider sur la carte STeaMi en Arduino : lire la position du curseur.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap Keycaps SteamiJacdac -->

# Le curseur Jacdac

![Un personnage pousse une grosse boule le long d'un rail ; un autre est assis dessus, les bras en l'air](/img/software/jacdac/jacdac-curseur-banniere.webp)

Le module Slider du kit Jacdac A de KittenBot est un curseur qui glisse d'un bout à l'autre. La bibliothèque donne sa position en pourcentage, de 0 à 100.

<PhotosJacdac modules={['slider']} />

## Le programme

Ce croquis règle le bleu de l'[anneau de LED](./anneau.md) avec le curseur : à un bout l'anneau est éteint, à l'autre il est bleu vif. Débrancher le curseur éteint l'anneau.

```cpp file=.external/arduino-steami/examples/JACDAC/Slider/Slider.ino

```

<EssayerExemple id="JACDAC/Slider" />

## Essayer

[![La carte, le curseur et l'anneau de LED sont sur un même câble. Curseur à 0 % : anneau éteint. À 50 % : bleu sombre. À 100 % : bleu vif. Curseur débranché : anneau éteint](/img/diagrams/module-curseur.svg)](pathname:///img/diagrams/module-curseur.svg)

1. Brancher le curseur et l'anneau de LED sur le connecteur Jacdac de la carte, dans n'importe quel ordre, puis lancer le croquis.
2. Pousser le curseur jusqu'au bout où l'anneau s'éteint : la position vaut 0 %.
3. Glisser lentement vers l'autre bout. Le bleu apparaît, puis devient de plus en plus vif, sur toutes les LED à la fois.
4. Faire des allers-retours rapides : l'anneau suit le doigt.
5. Laisser l'anneau allumé et débrancher le curseur seul. L'anneau s'éteint au bout d'environ 2 secondes. Rebrancher le curseur : le bleu revient.

## Comment ça marche

`position()` renvoie la position en pourcentage, que `* 255 / 100` convertit en composante bleue. Le croquis vérifie d'abord `isConnected()` : sans le curseur, il éteint l'anneau au lieu de le laisser sur sa dernière couleur. La boucle tourne toutes les 50 ms, assez vite pour que l'anneau suive le doigt.

## Méthodes

| Méthode                       | Rôle                                    |
| ----------------------------- | --------------------------------------- |
| `JacdacSlider slider(number)` | l'objet du curseur                      |
| `position()`                  | la position, en pourcentage, de 0 à 100 |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).
