---
title: "Le capteur d'humidité du sol Jacdac"
sidebar_label: 'Humidité du sol'
sidebar_position: 13
description: "Le module Jacdac Moisture Sensor sur la carte STeaMi en MicroPython : mesurer l'humidité de la terre d'un pot."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Le capteur d'humidité du sol Jacdac

![Un pot de fleur vu en coupe, sec en haut et humide en bas ; un personnage enfonce une sonde dans la terre](/img/software/jacdac/jacdac-humidite-sol-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module Moisture Sensor du Climate Action Kit de Forward Education se plante dans la terre d'un pot et mesure son humidité.

<PhotosJacdac modules={['moisture-sensor']} />

:::warning Garder les composants au sec

Seule la lame va dans la terre ou dans l'eau, jusqu'au trait marqué « max ». Le haut du module et la carte restent au sec.

:::

## Le programme

Ce programme affiche l'humidité du sol chaque seconde. Tremper la lame dans un verre d'eau, sans dépasser le trait, fait monter la valeur.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-humidite-sol/main.py

```

**Dossier** : <LienSample id="communication/jacdac-humidite-sol" />.

## Essayer

[![La carte et le capteur d'humidité du sol sont reliés par un câble. Quatre exemples : 0 % dans l'air, 20 % dans la terre sèche, 60 % dans la terre arrosée, 70 % dans un verre d'eau. La terre et l'eau restent sous le trait « max » de la lame](/img/diagrams/module-humidite-sol.svg)](pathname:///img/diagrams/module-humidite-sol.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le programme. Tenir le capteur en l'air, lame bien sèche : la valeur affichée dans la console est proche de 0.
2. Planter la lame dans un pot de terre sèche, jusqu'au trait « max ». Noter la valeur.
3. Verser un peu d'eau dans la terre, à côté de la lame et sans mouiller le haut du module. La valeur monte quand l'eau arrive à la lame.
4. Attendre que la valeur ne bouge plus et la noter. Les deux nombres sont les repères de ce pot : terre sèche et terre arrosée.
5. Retirer le capteur et essuyer la lame. La valeur redescend.

## Comment ça marche

`moisture()` renvoie un nombre de 0 (sec) à 100 (mouillé). C'est l'échelle du capteur, pas la quantité d'eau contenue dans la terre : deux terres différentes ne donnent pas la même valeur. Comparer des mesures faites dans le même pot.

Le capteur est sensible à la hauteur de lame mouillée. Dans un verre d'eau, un module essayé donne 0 % quand la lame trempe au quart, environ 60 % à la moitié et 70 % au trait « max » : il n'atteint pas 100. Enfoncer donc toujours la lame jusqu'au trait, sinon deux mesures ne se comparent pas.

La première lecture du programme dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

## Méthodes

| Méthode                    | Rôle                                                                                                                                      |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `MoistureSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `moisture()`               | l'humidité du sol, de 0 (sec) à 100 (mouillé)                                                                                             |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Plante qui a soif](./demos/plante.md) : un visage dit quand arroser.
