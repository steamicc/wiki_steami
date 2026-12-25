---
title: 'Dé à secouer'
sidebar_label: 'Dé à secouer'
sidebar_position: 20
description: 'Démo Jacdac sur la carte STeaMi en Arduino : secouer le module lance le dé, et le vibreur compte les points.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Dé à secouer

Secouer l'accéléromètre lance le dé : des faces défilent de plus en plus lentement, puis la dernière reste à l'écran. Le vibreur vibre alors autant de fois que le dé a de points : le résultat se lit aussi les yeux fermés.

<video src="/img/software/jacdac/de.webm" poster="/img/software/jacdac/de.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : une secousse du module fait défiler les faces du dé, puis le vibreur compte les points"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [vibreur](../vibreur.md) (Haptic Output).

Sans le vibreur, le dé marche quand même.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-de/jacdac-de.ino

```

<EssayerExemple id="communication/jacdac-de" source="sample" />

## Comment ça marche

- `wasGesture(JacdacGesture::SHAKE)` est vrai une fois par secousse.
- `lancer()` tire huit faces, de plus en plus lentement ; seule la dernière compte. `randomSeed(micros())` rend les tirages imprévisibles, car l'instant de la secousse change à chaque fois.
- `vibrate(150)` ne bloque pas : le `delay(400)` sépare les vibrations, pour pouvoir les compter.
- Un dernier appel à `wasGesture()` oublie une secousse faite pendant le lancer : sinon, le dé repartirait aussitôt.

## Pour aller plus loin

- Cacher l'écran et deviner le tirage avec le vibreur seul.
- Noter cent tirages dans un tableau : chaque face sort-elle aussi souvent que les autres ?
