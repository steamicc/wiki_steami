---
title: 'Le relais Jacdac'
sidebar_label: 'Relais'
sidebar_position: 8
description: 'Le module Jacdac Relay sur la carte STeaMi en Arduino : ouvrir et fermer un contact pour commander un petit appareil.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le relais Jacdac

![Un personnage actionne un levier ; la vanne d'un canal s'ouvre et l'eau fait tourner une petite roue](/img/software/jacdac/jacdac-relais-banniere.webp)

Le module Relay du kit Jacdac B de KittenBot est un interrupteur commandé par le croquis. Son contact, sur le bornier vert, ouvre ou ferme le circuit d'un autre appareil : une lampe à pile, un petit ventilateur.

<PhotosJacdac modules={['relay']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, le moniteur série affiche une ligne `J05`.

:::

:::danger Jamais le secteur

Le contact accepte 5 V et 1 A au plus, selon KittenBot. Ne jamais y brancher un appareil relié à une prise électrique.

:::

## Le programme

Ce croquis ferme le contact une seconde sur deux, dix fois. Le relais fait un clic à chaque changement : rien d'autre à brancher pour l'essayer.

```cpp file=.external/arduino-steami/examples/JACDAC/Relay/Relay.ino

```

<EssayerExemple id="JACDAC/Relay" />

## Essayer

[![La carte, le relais et le module Power sont sur un même câble. Un fil de la lampe passe par le relais, l'autre va directement à la pile. Contact ouvert : la lampe est éteinte. Contact fermé : la lampe est allumée](/img/diagrams/module-relais.svg)](pathname:///img/diagrams/module-relais.svg)

1. Brancher le relais et le module Power sur le connecteur Jacdac de la carte, et le chargeur sur le module Power. Laisser le bornier vert vide, puis lancer le croquis.
2. Écouter : un clic quand le contact se ferme, un autre une seconde plus tard quand il s'ouvre. À chaque clic, le moniteur série affiche l'état du contact. Après dix fermetures, le contact reste ouvert.
3. Prendre une petite lampe et sa pile, de 5 V et 1 A au plus : par exemple une lampe de 3 V et deux piles de 1,5 V. Sans brancher la pile, relier un fil de la lampe à une vis du bornier vert, et l'autre vis à une borne de la pile. L'autre fil de la lampe va directement à l'autre borne.
4. Brancher la pile. La lampe reste éteinte : le contact est ouvert.
5. Relancer le croquis. La lampe s'allume une seconde, s'éteint une seconde, dix fois. Le courant de la lampe vient de sa pile, pas de la carte.

## Comment ça marche

`on()` ferme le contact et `off()` l'ouvre. `isOn()` lit l'état dans le module lui-même.

Un relais qui redémarre ouvre son contact. Un croquis qui doit le garder fermé compare `isOn()` à l'état voulu, comme la démo [Ventilation automatique](./demos/ventilation.md).

## Méthodes

| Méthode                     | Rôle                                                                                                                                     |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacRelay relay(number)` | l'objet du relais ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `on()`                      | ferme le contact                                                                                                                         |
| `off()`                     | ouvre le contact                                                                                                                         |
| `isOn()`                    | `true` si le contact est fermé, lu dans le module                                                                                        |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Ventilation automatique](./demos/ventilation.md) : le relais suit la température.
