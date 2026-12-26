---
title: 'Thermomètre à aiguille'
sidebar_label: 'Thermomètre à aiguille'
sidebar_position: 22
description: 'Démo Jacdac sur la carte STeaMi en Arduino : un servomoteur montre la température sur un cadran en carton.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Thermomètre à aiguille

Un servomoteur sert d'aiguille : il tourne de 180 à 0 degrés quand la température passe de 10 à 40 °C. L'écran affiche la même température, pour régler le cadran.

<video src="/img/software/jacdac/thermometre-aiguille.webm" poster="/img/software/jacdac/thermometre-aiguille.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la température monte puis redescend, et l'aiguille du servomoteur la suit sur le cadran"></video>

## Matériel

- [capteur de température et d'humidité](../environnement.md) (Env Sensor) ;
- [module Servo](../servo.md) et un servomoteur sur sa sortie 1 ;
- [module Power](../power.md) avec son chargeur ;
- du carton pour l'aiguille et le cadran.

Dessiner un cadran en demi-cercle et le coller derrière le servomoteur, avec une graduation tous les 5 °C, soit tous les 30 degrés. Si l'aiguille tourne à l'envers, échanger les valeurs de `ANGLE_FROID` et `ANGLE_CHAUD`.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-thermometre-aiguille/jacdac-thermometre-aiguille.ino

```

<EssayerExemple id="communication/jacdac-thermometre-aiguille" source="sample" />

## Comment ça marche

- `anglePour()` transforme la température en angle, par une règle de trois. Au-delà de 10 ou de 40 °C, l'aiguille s'arrête au bout du cadran.
- `gauge()` dessine la même mesure à l'écran, sous forme d'arc.
- Capteur débranché, la température vaut `NAN` : l'aiguille garde sa position.

## Pour aller plus loin

- Changer `FROID` et `CHAUD` pour lire plus finement la température d'une pièce.
- Montrer l'humidité avec un second servomoteur, sur la sortie 2.
