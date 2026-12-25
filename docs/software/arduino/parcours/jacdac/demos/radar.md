---
title: 'Radar de recul'
sidebar_label: 'Radar de recul'
sidebar_position: 24
description: 'Démo Jacdac sur la carte STeaMi en Arduino : des bips de plus en plus rapprochés quand un obstacle approche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Radar de recul

Le buzzer fait des bips de plus en plus rapprochés quand un obstacle approche, comme dans une voiture qui recule. Sous 10 cm, le son est continu. Au-delà de 1 m, le radar se tait. L'écran affiche la distance et une barre qui se remplit.

<video src="/img/software/jacdac/radar.webm" poster="/img/software/jacdac/radar.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un obstacle approche, la barre se remplit et passe du vert au jaune puis au rouge"></video>

## Matériel

- [capteur de distance](../sonar.md) (Sonar Sensor).

Viser une surface plane et dure, comme un livre. Sans le module, le radar se tait et l'écran affiche « Module absent ».

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-radar/jacdac-radar.ino

```

<EssayerExemple id="communication/jacdac-radar" source="sample" />

## Comment ça marche

- `pauseBips()` transforme la distance en temps entre deux bips : 700 ms à 1 m, presque rien à 10 cm. Elle renvoie 0 pour un son continu et `SILENCE` quand rien n'est proche.
- La couleur suit la distance : vert au loin, jaune à 50 cm ou moins, rouge à 10 cm ou moins.

## Pour aller plus loin

- Rendre le son plus aigu quand l'obstacle approche.
- Fixer la carte et le capteur sur un véhicule à roulettes et chercher la distance où il faut freiner.
