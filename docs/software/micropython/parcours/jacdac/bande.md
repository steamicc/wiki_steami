---
title: 'Le ruban de LED avec Jacdac'
sidebar_label: 'Ruban de LED'
sidebar_position: 11
description: 'Le module Jacdac RGB Strip sur la carte STeaMi en MicroPython : allumer un ruban de LED pixel par pixel.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le ruban de LED avec Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module RGB Strip du kit Jacdac B de KittenBot commande un ruban de LED de couleur, branché sur son bornier à trois vis. Le ruban se programme comme l'[anneau de LED](./anneau.md), avec les mêmes méthodes.

<PhotosJacdac modules={['rgb-strip']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, la console affiche une ligne `J05`.

:::

## Le programme

Ce programme fait courir un point bleu le long du ruban, trois fois, puis l'éteint. Mettre dans `LONGUEUR` le nombre de LED du ruban, 75 au plus.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bande/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bande" />.

## Comment ça marche

`RgbStrip(length=LONGUEUR)` donne au module le nombre de LED du ruban. `set_pixel()` prépare une LED sans l'allumer ; `show()` envoie tout le ruban d'un coup. À chaque pas, le programme allume une LED et éteint la précédente.

Le ruban démarre à environ 10 % de luminosité, et la bibliothèque plafonne son courant. `set_brightness()` change la luminosité.

## Méthodes

| Méthode                           | Rôle                                                                                                                                                                                                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RgbStrip(number=0, length=None)` | l'objet du ruban ; `length` est son nombre de LED, 75 au plus ; sans lui, le module garde son réglage ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `fill(couleur)`                   | allume tout le ruban d'une couleur                                                                                                                                                                                           |
| `set_pixel(i, couleur)`           | prépare la LED `i`, la première est la 0                                                                                                                                                                                     |
| `show()`                          | envoie les LED préparées                                                                                                                                                                                                     |
| `clear()`                         | éteint le ruban                                                                                                                                                                                                              |
| `set_brightness(percent)`         | la luminosité, en pourcentage                                                                                                                                                                                                |
| `num_pixels()`                    | le nombre de LED                                                                                                                                                                                                             |

Une couleur est un triplet `(rouge, vert, bleu)`, chaque valeur allant de 0 à 255.

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Anneau de LED](./anneau.md) : les mêmes méthodes, avec huit LED.
