---
title: Animer un servomoteur
sidebar_position: 4
description: 'Un bras qui se place à un angle précis et y reste.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore regler activites Novmicro -->

# Animer un servomoteur

Une figurine tourne la tête dans une vitrine, le gouvernail d'un bateau radiocommandé s'oriente, un bras de robot pose une pièce toujours au même endroit. Chaque fois, il faut atteindre un angle précis et y rester. C'est le travail du **servomoteur**.

Un moteur ordinaire tourne tant qu'il est alimenté. Un servomoteur mesure sa position, la corrige, et s'arrête à l'angle demandé.

**Matériel** : la carte, les modules [Servo](/docs/software/arduino/parcours/jacdac/servo) et [Power](/docs/software/arduino/parcours/jacdac/power) du kit Jacdac B de KittenBot, un petit servomoteur (par exemple un SG-90) et un chargeur USB-C. **Durée** : environ 30 minutes.

## Le montage

![La carte, le module Servo et le module Power sur un même câble ; le servomoteur sur la sortie 1, le chargeur sur le module Power ; le bras à 0°, au centre à 90°, puis à 180°](/img/diagrams/montage-servomoteur.svg)

1. Brancher le servomoteur sur la sortie 1 du module Servo, marquée `S1`, en suivant les couleurs de fils écrites sur le module : marron, rouge, orange.
2. Relier les modules Servo et Power au connecteur Jacdac de la carte, dans n'importe quel ordre.
3. Brancher le chargeur sur le module Power.
4. Brancher la carte. Fixer un bras léger sur l'axe, sans forcer.

:::warning Le module Power est nécessaire

Un servomoteur demande plus de courant que la carte n'en donne. Sans le module Power et son chargeur, la console affiche une ligne `J05` et le bras ne tourne pas, ou mal.

:::

## Le programme

Le bras va d'un bout à l'autre de sa course : 0°, une seconde de pause, 180°, une seconde de pause, et ainsi de suite.

```cpp file=.external/arduino-steami-sample/examples/inovmicro/i13-servomoteur/i13-servomoteur.ino

```

<EssayerExemple id="inovmicro/i13-servomoteur" source="sample" />

## Comment ça marche

Le module Servo parle au servomoteur par des **impulsions** : 50 fois par seconde, il met le fil de signal à l'état haut un court instant. La durée de l'impulsion, le plus souvent de 0,5 à 2,5 millisecondes, donne l'angle. Le programme n'a pas à la calculer : la carte envoie l'angle au module, et le module fabrique le signal.

- **L'objet** : `JacdacServo servo(0, 1);` désigne le premier module Servo, sortie 1. Pour la seconde sortie, écrire `servo(0, 2)`.
- **La fonction `reglerServo()`** garde d'abord l'angle entre 0 et 180 avec `constrain()`, l'envoie avec `setAngle()`, puis l'écrit sur la console série.
- **La pause** laisse au bras le temps d'arriver : `setAngle()` n'attend pas la fin du mouvement.

### Si le bras tremble ou ne bouge pas

- Lire la console : `J01` veut dire qu'aucun module ne répond, `J05` que le module Power manque.
- Vérifier le chargeur sur le module Power.
- Vérifier le sens de la prise du servomoteur et la sortie : `S1`.
- Si le bras force et bourdonne aux deux bouts, ce modèle a une course plus courte. Réduire la course, par exemple de 30° à 150°.

## À essayer

1. Changer les deux angles, par exemple 45° et 135°.
2. Ajouter une courte pause au centre, avec `reglerServo(90);`.
3. Raccourcir les pauses : à partir de quelle durée le bras n'a-t-il plus le temps d'arriver ?

**Défi** : obtenir un mouvement lent et régulier, comme un essuie-glace. Le bras doit passer par tous les angles, par petits pas.

## Balayage par pas de 10° {#pwm-servo-sweep}

Ce second croquis va de 0° à 180° par pas de 10°, revient, puis se place au centre, à 90°. Il garde le même montage et ne tourne qu'une fois : appuyer sur RESET pour recommencer. Le moniteur série donne chaque angle, par exemple `Angle :  90°`, puis `Balayage terminé`.

```cpp file=.external/arduino-steami-sample/examples/activites/pwm-servo-sweep/pwm-servo-sweep.ino

```

<EssayerExemple id="activites/pwm-servo-sweep" source="sample" />

La page [Sortie PWM](/docs/software/arduino/explorer/broches/connecteur/pwm) montre ce type de signal, produit par une broche de la carte.

## Pour comprendre

- [Servomoteur](https://fr.wikipedia.org/wiki/Servomoteur) : ce que contient le petit boîtier.
- [Rétroaction](https://fr.wikipedia.org/wiki/R%C3%A9troaction) : mesurer, comparer, corriger, comme le régulateur de vitesse d'une voiture.
- [Robot industriel](https://fr.wikipedia.org/wiki/Robot_industriel) : des bras qui reposent sur le même principe.

_D'après la fiche [Animer avec un servomoteur](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/i13-servomoteur) du Wiki@LAB, qui propose aussi un déroulé pour la classe. Projet I-Novmicro #2, adapté de Let's STEAM, licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr)._

**La suite** : [Réaliser un projet](/docs/software/arduino/projets)
