---
title: 'Le capteur de lumière Jacdac'
sidebar_label: 'Capteur de lumière'
sidebar_position: 1
description: 'Le module Jacdac Light Sensor sur la carte STeaMi en Arduino : lire la lumière ambiante en pourcentage.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap Keycaps SteamiJacdac -->

# Le capteur de lumière Jacdac

![Un personnage ouvre un rideau ; la lumière du soleil éclaire un autre qui porte des lunettes noires](/img/software/jacdac/jacdac-lumiere-banniere.webp)

Le module Light Sensor du kit Jacdac A de KittenBot mesure la lumière qu'il reçoit. La bibliothèque la donne en pourcentage, de 0 (obscurité) à 100.

<PhotosJacdac modules={['light-sensor']} />

## Le programme

Ce croquis affiche la lumière deux fois par seconde. Approcher la main du capteur ou l'éclairer avec une lampe fait varier la valeur.

```cpp file=.external/arduino-steami/examples/JACDAC/LightSensor/LightSensor.ino

```

<EssayerExemple id="JACDAC/LightSensor" />

## Essayer

[![La carte et le capteur de lumière sont reliés par un câble. Trois exemples : 5 % avec une main au-dessus du capteur, 40 % à la lumière de la pièce, 95 % avec une lampe tout près](/img/diagrams/module-lumiere.svg)](pathname:///img/diagrams/module-lumiere.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le croquis. Dans le moniteur série, une nouvelle valeur s'affiche toutes les demi-secondes.
2. Poser le capteur sur la table et noter la valeur : c'est la lumière de la pièce.
3. Placer la main juste au-dessus du capteur, sans le toucher. La valeur baisse. Plus la main descend, plus la valeur s'approche de 0.
4. Éclairer le capteur avec une lampe de poche ou celle d'un téléphone. La valeur monte.
5. Éloigner lentement la lampe : la valeur redescend peu à peu.

## Comment ça marche

`JacdacLightSensor sensor;` crée l'objet du capteur : la bibliothèque cherche elle-même le module sur le bus. `lightLevel()` renvoie la mesure en pourcentage. `delay(500)` règle seulement le rythme de l'affichage.

La boucle `while` de `setup()` attend l'ouverture du moniteur série, deux secondes au plus, pour ne pas perdre les premières lignes.

## Méthodes

| Méthode                            | Rôle                                                                                                                                      |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacLightSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `lightLevel()`                     | la lumière reçue, en pourcentage, de 0 à 100                                                                                              |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Anneau de LED](./anneau.md) : un croquis qui colore l'anneau selon la lumière.
- [Lumière, couleur et gestes](../../explorer/lumiere/index.md) : le capteur de lumière de la carte elle-même, sur les V1a et V1b.
