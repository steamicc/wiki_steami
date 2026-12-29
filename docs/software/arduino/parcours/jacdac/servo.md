---
title: 'Les servomoteurs avec Jacdac'
sidebar_label: 'Servomoteurs'
sidebar_position: 10
description: 'Le module Jacdac Servo sur la carte STeaMi en Arduino : placer un ou deux servomoteurs à un angle choisi.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Les servomoteurs avec Jacdac

![Un grand rapporteur en demi-cercle ; un personnage déplace le bras, un autre montre où l'arrêter](/img/software/jacdac/jacdac-servo-banniere.webp)

Le module Servo du kit Jacdac B de KittenBot commande deux servomoteurs, branchés sur ses connecteurs à trois broches. Un servomoteur tourne jusqu'à l'angle demandé et s'y maintient.

<PhotosJacdac modules={['servo']} />

:::info Avec le module Power

Ce module demande plus de courant que le connecteur de la carte n'en donne. Brancher aussi le [module Power](./power.md) du kit, avec son chargeur. Sans lui, le moniteur série affiche une ligne `J05`.

:::

## Le programme

Ce croquis place le servomoteur de la sortie 1 à 0, 90, 180 puis 90 degrés, trois fois.

```cpp file=.external/arduino-steami/examples/JACDAC/Servo/Servo.ino

```

<EssayerExemple id="JACDAC/Servo" />

## Essayer

[![La carte, le module Servo et le module Power sont sur un même câble. Le servomoteur est sur la sortie 1, le chargeur sur le module Power. L'axe se place à 0, 90, 180 puis 90 degrés, une seconde chaque fois, et recommence : trois fois en tout](/img/diagrams/module-servo.svg)](pathname:///img/diagrams/module-servo.svg)

1. Ne rien accrocher à l'axe du servomoteur. Le brancher sur la sortie 1, marquée `S1`, en suivant les couleurs de fils écrites sur le module : marron, rouge, orange.
2. Brancher les modules Servo et Power sur le connecteur Jacdac de la carte, et le chargeur sur le module Power. Puis lancer le croquis.
3. Regarder l'axe et le moniteur série. L'angle demandé s'affiche chaque seconde, 0, 90, 180 puis 90, et l'axe tourne vers cet angle. La suite se joue trois fois.
4. Attendre la fin : l'axe s'arrête à 90 degrés, au milieu de sa course. Fixer alors un bras léger sur l'axe, sans forcer.
5. Écarter les doigts et relancer le croquis. Le bras va d'un côté, au milieu, de l'autre côté, puis revient au milieu. Le côté du 0 dépend du servomoteur.

## Comment ça marche

`JacdacServo servo(0, 1);` crée l'objet du servomoteur branché sur la sortie 1 du premier module Servo. Pour la seconde sortie, créer un autre objet : `JacdacServo servo2(0, 2);`. `setAngle()` n'attend pas que le bras soit arrivé : le `delay()` d'une seconde lui en laisse le temps.

## Méthodes

| Méthode                             | Rôle                                                                                                                                                                                                                                                                   |
| ----------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacServo servo(number, output)` | l'objet d'un servomoteur ; `output` est la sortie, 1 ou 2 (jusqu'à 3 sur la [Breakout Board](../../../../design/jacdac/kit-climat.md#breakout)) ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `setAngle(angle)`                   | tourne jusqu'à cet angle, en degrés                                                                                                                                                                                                                                    |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les actions ne font rien et le croquis continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Thermomètre à aiguille](./demos/thermometre-aiguille.md) : un servomoteur sert d'aiguille.
