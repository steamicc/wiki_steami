---
title: 'Le capteur solaire Jacdac'
sidebar_label: 'Capteur solaire'
sidebar_position: 14
description: 'Le module Jacdac Solar Sensor sur la carte STeaMi en MicroPython : lire la lumière reçue, en pourcentage.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur solaire Jacdac

![Un personnage prend le soleil dans un transat ; un autre tient une jauge jaune presque pleine](/img/software/jacdac/jacdac-soleil-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module Solar Sensor du Climate Action Kit de Forward Education mesure la lumière qu'il reçoit. La bibliothèque la donne en pourcentage, de 0 (obscurité) à 100.

<PhotosJacdac modules={['solar-sensor']} />

## Le programme

Ce programme affiche la lumière deux fois par seconde. Tourner le module vers la fenêtre ou vers une lampe fait monter la valeur.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-soleil/main.py

```

**Dossier** : <LienSample id="communication/jacdac-soleil" />.

## Essayer

[![La carte et le capteur solaire sont reliés par un câble. Le capteur est à la même distance d'une lampe dans trois directions. Trois exemples : 10 % dos à la lampe, 40 % de profil, 90 % face à la lampe](/img/diagrams/module-soleil.svg)](pathname:///img/diagrams/module-soleil.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le programme. Dans la console, une nouvelle valeur s'affiche toutes les demi-secondes.
2. Allumer une lampe de bureau et tenir le capteur devant elle, dos à la lumière. Noter la valeur.
3. Tourner lentement le capteur vers la lampe, sans changer la distance. La valeur monte et devient la plus grande quand il est bien en face.
4. Garder le capteur en face et le reculer. La valeur baisse : la distance compte aussi.
5. Éteindre la lampe et recommencer près d'une fenêtre, pour trouver la direction la plus lumineuse.

## Comment ça marche

`light_level()` renvoie la lumière reçue. Ce pourcentage est l'échelle du capteur : il sert à comparer deux endroits ou deux directions, pas à donner un éclairement en lux.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                 | Rôle                                                                                                                                      |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `SolarSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `light_level()`         | la lumière reçue, en pourcentage, de 0 à 100                                                                                              |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

La bibliothèque reconnaît un module par ce qu'il sait faire. `SolarSensor` accepte donc aussi le [Light Sensor](./lumiere.md) de KittenBot, et `LightSensor` le Solar Sensor. Quand les deux sont branchés, vérifier lequel est utilisé avec `device_id()` et `jacdac.devices()`.

## Voir aussi

- [Chasse au soleil](./demos/chasse-soleil.md) : trouver la direction la plus lumineuse.
