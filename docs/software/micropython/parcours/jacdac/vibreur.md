---
title: 'Le vibreur Jacdac'
sidebar_label: 'Vibreur'
sidebar_position: 9
description: "Le module Jacdac Haptic Output sur la carte STeaMi en MicroPython : faire vibrer le module, d'une durée et d'une force choisies."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le vibreur Jacdac

![Un gros réveil saute sur une table en vibrant ; un personnage tremble avec lui, un autre rit](/img/software/jacdac/jacdac-vibreur-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module Haptic Output du kit Jacdac B de KittenBot porte un petit moteur vibrant, comme un téléphone. Il donne une information par le toucher, sans regarder l'écran ni faire de bruit.

<PhotosJacdac modules={['haptic-output']} />

## Le programme

Ce programme fait vibrer le module quatre fois, de plus en plus fort.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-vibreur/main.py

```

**Dossier** : <LienSample id="communication/jacdac-vibreur" />.

## Essayer

[![La carte et le vibreur sont reliés par un câble. Une vibration de 0,4 seconde commence chaque seconde, suivie d'un silence. La force passe de 40 % à 60 %, 80 %, puis 100 %](/img/diagrams/module-vibreur.svg)](pathname:///img/diagrams/module-vibreur.svg)

1. Brancher le vibreur sur le connecteur Jacdac de la carte et le tenir entre deux doigts.
2. Lancer le programme. Le module vibre quatre fois, une fois par seconde, et chaque vibration est plus forte que la précédente. La force s'affiche dans la console au même moment : 40, 60, 80, puis 100 %.
3. Après la quatrième vibration, le module reste immobile : le programme est fini. Le relancer pour recommencer.
4. Relancer en fermant les yeux et compter les vibrations. Reconnaître la plus faible et la plus forte, seulement au toucher.

## Comment ça marche

`vibrate(400, force)` demande une vibration de 400 ms et rend la main tout de suite : le programme continue pendant que le module vibre. La pause d'une seconde laisse donc un silence entre deux vibrations. `vibrate(0)` arrête une vibration en cours.

## Méthodes

| Méthode                    | Rôle                                                                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Haptic(number=0)`         | l'objet du vibreur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `vibrate(ms, percent=100)` | vibre pendant `ms` millisecondes, 10 secondes au plus, à la force `percent`, en pourcentage (100 si elle est omise)                       |
| `vibrate(0)`               | arrête la vibration                                                                                                                       |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Dé à secouer](./demos/de.md) : le module vibre autant de fois que le dé a de points.
