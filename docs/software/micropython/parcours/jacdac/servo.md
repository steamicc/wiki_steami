---
title: 'Les servomoteurs avec Jacdac'
sidebar_label: 'Servomoteurs'
sidebar_position: 10
description: 'Le module Jacdac Servo sur la carte STeaMi en MicroPython : placer un ou deux servomoteurs à un angle choisi.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Les servomoteurs avec Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Servo du kit Jacdac B de KittenBot commande deux servomoteurs, branchés sur ses connecteurs à trois broches. Un servomoteur tourne jusqu'à l'angle demandé et s'y maintient.

<PhotosJacdac modules={['servo']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, la console affiche une ligne `J05`.

:::

## Le programme

Ce programme place le servomoteur de la sortie 1 à 0, 90, 180 puis 90 degrés, trois fois.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-servo/main.py

```

**Dossier** : <LienSample id="communication/jacdac-servo" />.

## Comment ça marche

`Servo(output=1)` crée l'objet du servomoteur branché sur la sortie 1. Pour la seconde sortie, créer un autre objet : `Servo(output=2)`. `set_angle()` n'attend pas que le bras soit arrivé : la pause d'une seconde lui en laisse le temps.

## Méthodes

| Méthode                     | Rôle                                                                                                                                                                             |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Servo(number=0, output=1)` | l'objet d'un servomoteur ; `output` est la sortie, 1 ou 2 ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `set_angle(angle)`          | tourne jusqu'à cet angle, en degrés                                                                                                                                              |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Thermomètre à aiguille](./demos/thermometre-aiguille.md) : un servomoteur sert d'aiguille.
