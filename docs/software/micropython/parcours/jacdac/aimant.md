---
title: "Le capteur d'aimant Jacdac"
sidebar_label: Capteur d'aimant
sidebar_position: 5
description: "Le module Jacdac Magnet Sensor sur la carte STeaMi en MicroPython : force du champ et arrivée d'un aimant."
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# Le capteur d'aimant Jacdac

![Un personnage avance avec un gros aimant en fer à cheval ; l'aiguille d'un cadran monte devant un autre, surpris](/img/software/jacdac/jacdac-aimant-banniere.webp)

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module Magnet Sensor du kit Jacdac A de KittenBot mesure le champ magnétique d'un aimant proche. La bibliothèque donne sa force en pourcentage, et dit quand un aimant arrive.

<PhotosJacdac modules={['magnet-sensor']} />

## Le programme

Ce programme affiche la force du champ deux fois par seconde, et `Aimant !` chaque fois qu'un aimant s'approche :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-aimant/main.py

```

**Dossier** : <LienSample id="communication/jacdac-aimant" />.

## Essayer

[![La carte et le capteur d'aimant sont reliés par un câble. Aimant loin : force 0 %. Plus près : 15 % par exemple. Tout près : 60 % par exemple, et l'aimant est signalé. Le seuil est à environ 20 %](/img/diagrams/module-aimant.svg)](pathname:///img/diagrams/module-aimant.svg)

1. Brancher le capteur d'aimant sur le connecteur Jacdac de la carte, puis lancer le programme. Garder l'aimant loin : la force reste à 0 %.
2. Approcher lentement l'aimant du capteur. La force quitte 0, puis augmente. Vers 20 %, une ligne signale l'aimant.
3. Laisser l'aimant en place : la force continue de s'afficher, mais l'aimant n'est pas signalé une deuxième fois. Pour cela, il faut l'éloigner puis le rapprocher.
4. Passer l'aimant très vite devant le capteur. Il est signalé, même si la force affichée est déjà revenue à 0 %.
5. Retourner l'aimant et l'approcher par son autre face : la force augmente aussi, car le programme ne tient pas compte du pôle.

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
