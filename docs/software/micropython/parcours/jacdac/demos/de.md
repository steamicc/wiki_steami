---
title: 'Dé à secouer'
sidebar_label: 'Dé à secouer'
sidebar_position: 20
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : secouer le module lance le dé, et le vibreur compte les points.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Dé à secouer

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Secouer l'accéléromètre lance le dé : des faces défilent de plus en plus lentement, puis la dernière reste à l'écran. Le vibreur vibre alors autant de fois que le dé a de points : le résultat se lit aussi les yeux fermés.

<video src="/img/software/jacdac/de.webm" poster="/img/software/jacdac/de.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : une secousse du module fait défiler les faces du dé, puis le vibreur compte les points"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [vibreur](../vibreur.md) (Haptic Output).

Sans le vibreur, le dé marche quand même.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-de/main.py

```

**Dossier** : <LienSample id="communication/jacdac-de" />.

## Comment ça marche

- `was_gesture('shake')` est vrai une fois par secousse.
- `lancer()` tire huit faces, de plus en plus lentement ; seule la dernière compte.
- `vibrate(150)` ne bloque pas : la pause de 400 ms sépare les vibrations, pour pouvoir les compter.
- Un dernier appel à `was_gesture('shake')` oublie une secousse faite pendant le lancer : sinon, le dé repartirait aussitôt.

## Pour aller plus loin

- Cacher l'écran et deviner le tirage avec le vibreur seul.
- Noter cent tirages dans un tableau : chaque face sort-elle aussi souvent que les autres ?
