---
title: 'Le ruban de LED avec Jacdac'
sidebar_label: 'Ruban de LED'
sidebar_position: 11
description: 'Le module Jacdac RGB Strip sur la carte STeaMi en MicroPython : allumer un ruban de LED pixel par pixel.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le ruban de LED avec Jacdac

![Trois personnages défilent en portant un long ruban de petites lampes aux couleurs de l'arc-en-ciel](/img/software/jacdac/jacdac-bande-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module RGB Strip du kit Jacdac B de KittenBot commande un ruban de LED de couleur, branché sur son bornier à trois vis. Le ruban se programme comme l'[anneau de LED](./anneau.md), avec les mêmes méthodes.

<PhotosJacdac modules={['rgb-strip']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, la console affiche une ligne `J05`.

:::

## Le programme

Ce programme fait courir un point bleu le long du ruban, trois fois, puis l'éteint. Mettre dans `LONGUEUR` le nombre de LED du ruban, 32 au plus.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bande/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bande" />.

## Essayer

[![La carte, le module RGB Strip et le module Power sont sur un même câble. Le ruban est sur le module RGB Strip, le chargeur sur le module Power. Un point bleu part de la première LED, avance d'une LED à chaque pas jusqu'à la dernière, puis tout s'éteint](/img/diagrams/module-bande.svg)](pathname:///img/diagrams/module-bande.svg)

1. Avant de brancher le chargeur et la carte, relier le ruban au bornier du module RGB Strip. Suivre les repères écrits à côté des vis, comme `5V` pour l'alimentation et `DIN` pour les données. Si un repère ne se lit pas, chercher dans la notice du module plutôt que deviner : un fil mal placé peut abîmer le ruban.
2. Brancher les modules RGB Strip et Power sur le connecteur Jacdac de la carte, et le chargeur sur le module Power. Puis lancer le programme.
3. Suivre le point bleu. Il part de la première LED, du côté du module, et avance d'une LED à la fois. Il parcourt 10 LED en une seconde environ. À la fin, le ruban s'éteint.
4. Compter les LED du ruban. S'il y en a plus de 10, le point s'arrête avant le bout. Remplacer 10 par le bon nombre au début du programme, puis le relancer. Le point va jusqu'à la dernière LED.
5. Changer la couleur : remplacer `0, 0, 255` par `255, 0, 0`, puis relancer. Le point est rouge.

## Comment ça marche

`RgbStrip(length=LONGUEUR)` donne au module le nombre de LED du ruban. `set_pixel()` prépare une LED sans l'allumer ; `show()` envoie tout le ruban d'un coup. À chaque pas, le programme allume une LED et éteint la précédente.

Le ruban démarre à environ 10 % de luminosité, et la bibliothèque plafonne son courant. `set_brightness()` change la luminosité.

## Méthodes

| Méthode                           | Rôle                                                                                                                                                                                                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `RgbStrip(number=0, length=None)` | l'objet du ruban ; `length` est son nombre de LED, 32 au plus ; sans lui, le module garde son réglage ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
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
