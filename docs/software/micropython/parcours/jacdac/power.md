---
title: "Le module d'alimentation Jacdac"
sidebar_label: 'Alimentation (Power)'
sidebar_position: 12
description: 'Le module Jacdac Power sur la carte STeaMi en MicroPython : alimenter les modules gourmands et détecter une surcharge.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le module d'alimentation Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Power du kit Jacdac B de KittenBot alimente la chaîne de modules avec un chargeur USB-C. Il est nécessaire avec les servomoteurs, le relais et le ruban de LED, qui demandent plus de courant que la carte n'en donne.

<PhotosJacdac modules={['power']} />

## Le programme

Ce programme affiche chaque seconde l'état du module, et prévient quand il a coupé le courant parce que les autres modules en demandaient trop.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-alimentation/main.py

```

**Dossier** : <LienSample id="communication/jacdac-alimentation" />.

## Comment ça marche

`status()` renvoie l'état du module sous forme de texte ; le dictionnaire `ETATS` le traduit. `was_overloaded()` dit si une surcharge a eu lieu depuis le dernier appel, même brève.

## Les états

| État            | Signification                                            |
| --------------- | -------------------------------------------------------- |
| `POWERING`      | le module alimente la chaîne                             |
| `OVERLOAD`      | surcharge : débrancher un servomoteur ou un ruban de LED |
| `OVERPROVISION` | une autre source alimente déjà la chaîne                 |
| `DISALLOWED`    | la sortie est coupée                                     |
| texte vide      | le module est absent                                     |

## Méthodes

| Méthode            | Rôle                                                      |
| ------------------ | --------------------------------------------------------- |
| `PowerModule()`    | l'objet du module                                         |
| `status()`         | l'état du module, un mot du tableau ci-dessus             |
| `was_overloaded()` | `True` si une surcharge a eu lieu depuis le dernier appel |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, l'état est vide et le programme continue (voir [Module absent](./index.md#module-absent)).

La bibliothèque ne permet pas d'éteindre le module : quand il alimente seul la chaîne, il se couperait lui-même, jusqu'à ce que son chargeur soit débranché puis rebranché.

## Voir aussi

- [Alimentation des modules Jacdac](../../../../design/jacdac/alimentation.md) : les courants mesurés.
