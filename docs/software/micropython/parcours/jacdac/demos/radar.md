---
title: 'Radar de recul'
sidebar_label: 'Radar de recul'
sidebar_position: 24
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : des bips de plus en plus rapprochés quand un obstacle approche.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Radar de recul

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Le buzzer fait des bips de plus en plus rapprochés quand un obstacle approche, comme dans une voiture qui recule. Sous 10 cm, le son est continu. Au-delà de 1 m, le radar se tait. L'écran affiche la distance et une barre qui se remplit.

<video src="/img/software/jacdac/radar.webm" poster="/img/software/jacdac/radar.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un obstacle approche, la barre se remplit et passe du vert au jaune puis au rouge"></video>

## Matériel

- [capteur de distance](../sonar.md) (Sonar Sensor).

Viser une surface plane et dure, comme un livre. Sans le module, le radar se tait et l'écran affiche « Module absent ».

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-radar/main.py

```

**Dossier** : <LienSample id="communication/jacdac-radar" />.

## Comment ça marche

- `pause()` transforme la distance en temps entre deux bips : 700 ms à 1 m, presque rien à 10 cm. Elle renvoie 0 pour un son continu et `None` pour le silence.
- La couleur suit la distance : vert au loin, jaune à 50 cm ou moins, rouge à 10 cm ou moins.
- Le bloc `finally` coupe le son quand le programme s'arrête.

## Pour aller plus loin

- Rendre le son plus aigu quand l'obstacle approche.
- Fixer la carte et le capteur sur un véhicule à roulettes et chercher la distance où il faut freiner.
