---
title: "Le capteur de température et d'humidité Jacdac"
sidebar_label: 'Température et humidité'
sidebar_position: 7
description: "Le module Jacdac Env Sensor sur la carte STeaMi en MicroPython : lire la température et l'humidité de l'air loin de la carte."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Le capteur de température et d'humidité Jacdac

![Un personnage dehors, sous un arbre, tient un thermomètre et une goutte d'eau ; un autre l'écoute de son fauteuil avec un cornet](/img/software/jacdac/jacdac-environnement-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module Env Sensor du kit Jacdac B de KittenBot mesure la température et l'humidité de l'air. Au bout de son câble, il ne reçoit pas la chaleur de la carte, qui fausse les mesures de ses propres capteurs.

<PhotosJacdac modules={['env-sensor']} />

## Le programme

Ce programme affiche la température et l'humidité toutes les deux secondes. Souffler doucement sur le module fait monter l'humidité.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-environnement/main.py

```

**Dossier** : <LienSample id="communication/jacdac-environnement" />.

## Essayer

[![La carte et le capteur de température et d'humidité sont reliés par un câble. Trois exemples : 21 °C et 45 % sur la table, 22 °C et 75 % quand on souffle dessus, 26 °C et 50 % au creux de la main](/img/diagrams/module-environnement.svg)](pathname:///img/diagrams/module-environnement.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le programme. Laisser le capteur sur la table et noter les deux valeurs affichées dans la console : ce sont celles de l'air de la pièce.
2. Souffler doucement sur le capteur, bouche ouverte, comme pour faire de la buée sur une vitre. À la mesure suivante, l'humidité a nettement monté.
3. Attendre sans y toucher. L'humidité redescend peu à peu vers sa valeur de départ.
4. Tenir le capteur au creux de la main pendant une minute. La température monte lentement : le capteur se réchauffe au contact de la peau.
5. Reposer le capteur sur la table. La température peut mettre quelques minutes à redescendre : avant de noter une mesure, attendre qu'elle ne bouge plus.

## Comment ça marche

`temperature()` renvoie des degrés Celsius et `humidity()` un pourcentage. Le module dort quand il vient d'être branché : la bibliothèque le réveille à la première lecture, qui dure alors environ 0,2 s.

## Méthodes

| Méthode               | Rôle                                                                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `EnvSensor(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `temperature()`       | la température, en °C                                                                                                                     |
| `humidity()`          | l'humidité relative, en pourcentage                                                                                                       |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Ventilation automatique](./demos/ventilation.md) : un relais met en marche un ventilateur quand il fait trop chaud ;
- [Thermomètre à aiguille](./demos/thermometre-aiguille.md) : un servomoteur montre la température.
