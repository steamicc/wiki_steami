---
title: "Le capteur d'aimant Jacdac"
sidebar_label: Capteur d'aimant
sidebar_position: 5
description: "Le module Jacdac Magnet Sensor sur la carte STeaMi en MicroPython : force du champ et arrivée d'un aimant."
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Le capteur d'aimant Jacdac

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Magnet Sensor du kit Jacdac A de KittenBot mesure le champ magnétique d'un aimant proche. La bibliothèque donne sa force en pourcentage, et dit quand un aimant arrive.

<PhotosJacdac modules={['magnet-sensor']} />

## Le programme

Ce programme affiche la force du champ deux fois par seconde, et `Aimant !` chaque fois qu'un aimant s'approche :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-aimant/main.py

```

**Dossier** : <LienSample id="communication/jacdac-aimant" />.

## Comment ça marche

- `strength()` renvoie la force en pourcentage, de 0 à 100. En dessous d'environ 12 %, elle vaut 0.
- `is_detected()` dit si un aimant est là maintenant.
- `was_detected()` est vrai une seule fois par arrivée d'un aimant depuis le dernier appel, même si l'aimant est venu et reparti pendant `sleep_ms(500)` : la bibliothèque surveille le capteur en arrière-plan.

## Méthodes

| Méthode                  | Rôle                                                            |
| ------------------------ | --------------------------------------------------------------- |
| `MagnetSensor(number=0)` | l'objet du capteur                                              |
| `strength()`             | la force du champ, en pourcentage (0 en dessous d'environ 12 %) |
| `is_detected()`          | `True` si un aimant est détecté maintenant                      |
| `was_detected()`         | `True` une fois par arrivée d'un aimant depuis le dernier appel |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Boussole](../../explorer/mouvement/boussole/index.md) : le magnétomètre de la carte elle-même, qui mesure le champ terrestre.
