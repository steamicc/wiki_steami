---
title: 'Le capteur de lumière Jacdac'
sidebar_label: Capteur de lumière
sidebar_position: 1
description: 'Le module Jacdac Light Sensor sur la carte STeaMi en MicroPython : lire la lumière ambiante en pourcentage.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Le capteur de lumière Jacdac

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Light Sensor du kit Jacdac A de KittenBot mesure la lumière qu'il reçoit. La bibliothèque la donne en pourcentage, de 0 (obscurité) à 100.

<PhotosJacdac modules={['light-sensor']} />

## Le programme

Ce programme affiche la lumière deux fois par seconde. Approcher la main du capteur ou l'éclairer avec une lampe fait varier la valeur.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-lumiere/main.py

```

**Dossier** : <LienSample id="communication/jacdac-lumiere" />.

## Comment ça marche

`LightSensor()` crée l'objet du capteur : la bibliothèque cherche elle-même le module sur le bus. `light_level()` renvoie la dernière mesure en pourcentage. La boucle n'a rien d'autre à faire : `sleep_ms(500)` règle seulement le rythme de l'affichage.

## Méthodes

| Méthode                 | Rôle                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `LightSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `light_level()`         | la lumière reçue, en pourcentage, de 0 à 100                                                                                              |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Anneau de LED](./anneau.md) : un programme qui colore l'anneau selon la lumière.
- [Lumière, couleur et gestes](../../explorer/lumiere/index.md) : le capteur de lumière de la carte elle-même, sur les V1a et V1b.
