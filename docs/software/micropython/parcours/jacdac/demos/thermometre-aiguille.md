---
title: 'Thermomètre à aiguille'
sidebar_label: 'Thermomètre à aiguille'
sidebar_position: 22
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un servomoteur montre la température sur un cadran en carton.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Thermomètre à aiguille

![Une aiguille montre l'orange sur un cadran allant du bleu au rouge ; un personnage grelotte à gauche, un autre a chaud à droite](/img/software/jacdac/demo-thermometre-aiguille-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un servomoteur sert d'aiguille : il tourne de 180 à 0 degrés quand la température passe de 10 à 40 °C. L'écran affiche la même température, pour régler le cadran.

<video src="/img/software/jacdac/thermometre-aiguille.webm" poster="/img/software/jacdac/thermometre-aiguille.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte puis redescend, et l'aiguille du servomoteur la suit sur le cadran"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [module Servo](../servo.md) et un servomoteur sur sa sortie 1 ;
- [module Power](../power.md) avec son chargeur ;
- du carton pour l'aiguille et le cadran.

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour un servomoteur. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le capteur de température et d'humidité, le module Servo avec un servomoteur sur la sortie 1 et le module Power sont sur un même câble. Lancer sans aiguille, fixer l'aiguille sur la température de l'écran, puis réchauffer le capteur : l'aiguille va vers la droite du cadran, de 10 à 40 °C](/img/diagrams/jacdac-thermometre-aiguille.svg)](pathname:///img/diagrams/jacdac-thermometre-aiguille.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher le servomoteur sur la **sortie 1** du module Servo, et le chargeur sur le module Power.
3. Dessiner un cadran en demi-cercle : 10 °C à gauche, 40 °C à droite, et une graduation tous les 5 °C, soit tous les 30 degrés. Le coller derrière le servomoteur.
4. Lancer le programme **sans aiguille**. Le servomoteur tourne, puis s'arrête à l'angle qui correspond à la température.
5. Fixer alors l'aiguille, sans forcer, pour qu'elle montre sur le cadran la température affichée à l'écran.

## Essayer

1. Comparer l'aiguille et l'écran : ils donnent la même température, mise à jour chaque seconde.
2. Tenir le capteur dans la main. La température monte et l'aiguille avance vers 40 °C.
3. Lâcher le capteur : l'aiguille revient lentement.
4. Si l'aiguille tourne à l'envers, la retirer et échanger les valeurs de `ANGLE_FROID` et `ANGLE_CHAUD`. Relancer le programme, puis fixer de nouveau l'aiguille sur la température de l'écran.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-thermometre-aiguille/main.py

```

**Dossier** : <LienSample id="communication/jacdac-thermometre-aiguille" />.

## Comment ça marche

- `angle_pour()` transforme la température en angle, par une règle de trois. Au-delà de 10 ou de 40 °C, l'aiguille s'arrête au bout du cadran.
- `gauge()` dessine la même mesure à l'écran, sous forme d'arc.
- Capteur débranché, la température vaut `nan` : l'aiguille garde sa position.

## Pour aller plus loin

- Changer `FROID` et `CHAUD` pour lire plus finement la température d'une pièce.
- Montrer l'humidité avec un second servomoteur, sur la sortie 2.
