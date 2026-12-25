---
title: 'Le relais Jacdac'
sidebar_label: 'Relais'
sidebar_position: 8
description: 'Le module Jacdac Relay sur la carte STeaMi en MicroPython : ouvrir et fermer un contact pour commander un petit appareil.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le relais Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Relay du kit Jacdac B de KittenBot est un interrupteur commandé par le programme. Son contact, sur le bornier vert, ouvre ou ferme le circuit d'un autre appareil : une lampe à pile, un petit ventilateur.

<PhotosJacdac modules={['relay']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, la console affiche une ligne `J05`.

:::

:::danger Jamais le secteur

Le contact accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

## Le programme

Ce programme ferme le contact une seconde sur deux, dix fois. Le relais fait un clic à chaque changement : rien d'autre à brancher pour l'essayer.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-relais/main.py

```

**Dossier** : <LienSample id="communication/jacdac-relais" />.

## Comment ça marche

`on()` ferme le contact et `off()` l'ouvre. `is_on()` lit l'état dans le module lui-même. Le bloc `finally` ouvre le contact à la fin, même si le programme est arrêté au milieu.

Un relais qui redémarre ouvre son contact. Un programme qui doit le garder fermé compare `is_on()` à l'état voulu, comme la démo [Ventilation automatique](./demos/ventilation.md).

## Méthodes

| Méthode           | Rôle                                                                                                                                     |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `Relay(number=0)` | l'objet du relais ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `on()`            | ferme le contact                                                                                                                         |
| `off()`           | ouvre le contact                                                                                                                         |
| `is_on()`         | `True` si le contact est fermé, lu dans le module                                                                                        |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Ventilation automatique](./demos/ventilation.md) : le relais suit la température.
