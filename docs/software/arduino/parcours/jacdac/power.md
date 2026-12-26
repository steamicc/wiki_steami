---
title: "Le module d'alimentation Jacdac"
sidebar_label: 'Alimentation (Power)'
sidebar_position: 12
description: 'Le module Jacdac Power sur la carte STeaMi en Arduino : alimenter les modules gourmands et détecter une surcharge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le module d'alimentation Jacdac

Le module Power du kit Jacdac B de KittenBot alimente la chaîne de modules avec un chargeur USB-C. Il est nécessaire avec les servomoteurs, le relais et le ruban de LED, qui demandent plus de courant que la carte n'en donne.

<PhotosJacdac modules={['power']} />

## Le programme

Ce croquis affiche chaque seconde l'état du module, et prévient quand il a coupé le courant parce que les autres modules en demandaient trop.

```cpp file=.external/arduino-steami/examples/JACDAC/PowerModule/PowerModule.ino

```

<EssayerExemple id="JACDAC/PowerModule" />

## Comment ça marche

`status()` renvoie l'état du module sous forme de texte. `wasOverloaded()` dit si une surcharge a eu lieu depuis le dernier appel, même brève.

## Les états

| État            | Signification                                            |
| --------------- | -------------------------------------------------------- |
| `POWERING`      | le module alimente la chaîne                             |
| `OVERLOAD`      | surcharge : débrancher un servomoteur ou un ruban de LED |
| `OVERPROVISION` | une autre source alimente déjà la chaîne                 |
| `DISALLOWED`    | la sortie est coupée                                     |
| texte vide      | le module est absent                                     |

## Méthodes

| Méthode                   | Rôle                                                      |
| ------------------------- | --------------------------------------------------------- |
| `JacdacPowerModule power` | l'objet du module                                         |
| `status()`                | l'état du module, un mot du tableau ci-dessus             |
| `wasOverloaded()`         | `true` si une surcharge a eu lieu depuis le dernier appel |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, l'état est vide et le croquis continue (voir [Module absent](./index.md#module-absent)).

La bibliothèque ne permet pas d'éteindre le module : quand il alimente seul la chaîne, il se couperait lui-même, jusqu'à ce que son chargeur soit débranché puis rebranché.

## Voir aussi

- [Alimentation des modules Jacdac](../../../../design/jacdac/alimentation.md) : les courants mesurés.
