---
title: 'Dé à secouer'
sidebar_label: 'Dé à secouer'
sidebar_position: 20
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : secouer le module lance le dé, et le vibreur compte les points.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Dé à secouer

![Un dé géant roule en l'air ; un personnage vient de le lancer, un autre croise les doigts](/img/software/jacdac/demo-de-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Secouer l'accéléromètre lance le dé : des faces défilent de plus en plus lentement, puis la dernière reste à l'écran. Le vibreur vibre alors autant de fois que le dé a de points : le résultat se lit aussi les yeux fermés.

<video src="/img/software/jacdac/de.webm" poster="/img/software/jacdac/de.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : une secousse du module fait défiler les faces du dé, puis le vibreur compte les points"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [vibreur](../vibreur.md) (Haptic Output).

Sans le vibreur, le dé marche quand même.

## Montage

[![La carte, l'accéléromètre et le vibreur sont sur un même câble. Secouer l'accéléromètre : des faces défilent, puis la dernière reste. Pour un 4, le vibreur vibre quatre fois](/img/diagrams/jacdac-de.svg)](pathname:///img/diagrams/jacdac-de.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser la carte sur la table. Garder assez de câble libre pour secouer l'accéléromètre sans tirer sur la carte.
3. Poser le vibreur sous les doigts de l'autre main, pour bien sentir les vibrations.

## Essayer

1. Au départ, l'écran montre la face 1, avec son point rouge, et « Secouer le module ».
2. Prendre l'accéléromètre en main et le secouer d'un coup sec. Huit faces défilent, de plus en plus lentement.
3. La dernière face reste à l'écran : c'est le résultat. Il s'affiche aussi dans la console, par exemple « Tirage : 4 ».
4. Compter les vibrations : il y en a autant que de points.
5. Attendre la fin des vibrations pour relancer le dé. Une secousse faite trop tôt ne compte pas.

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
