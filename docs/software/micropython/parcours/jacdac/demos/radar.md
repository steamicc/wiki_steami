---
title: 'Radar de recul'
sidebar_label: 'Radar de recul'
sidebar_position: 24
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : des bips de plus en plus rapprochés quand un obstacle approche.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac sonar -->

# Radar de recul

![Une petite voiture envoie des ondes vers une pile de cartons ; un personnage lève les mains pour l'arrêter](/img/software/jacdac/demo-radar-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Le buzzer fait des bips de plus en plus rapprochés quand un obstacle approche, comme dans une voiture qui recule. À 10 cm ou moins, le son est continu. Au-delà de 1 m, le radar se tait. L'écran affiche la distance et une barre qui se remplit.

<video src="/img/software/jacdac/radar.webm" poster="/img/software/jacdac/radar.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un obstacle approche, la barre se remplit et passe du vert au jaune puis au rouge"></video>

## Matériel

- [capteur de distance](../sonar.md) (Sonar Sensor).

## Montage

[![La carte et le capteur de distance sont reliés par un câble. Obstacle à plus de 1 mètre : silence, en vert. À 80 centimètres : bips espacés, en vert. À 30 centimètres : bips rapprochés, en jaune. À 10 centimètres ou moins : son continu, en rouge](/img/diagrams/jacdac-radar.svg)](pathname:///img/diagrams/jacdac-radar.svg)

1. Brancher le capteur de distance sur le connecteur Jacdac de la carte. Si le radar se tait et que l'écran affiche « Module absent », vérifier le câble.
2. Poser le capteur au bord d'une table, tourné vers un espace vide de plus de 1 m.
3. Prendre un livre pour servir d'obstacle : il faut une surface plane et dure. Le tenir bien en face du capteur.

## Essayer

1. Tenir le livre à plus de 1 m du capteur. L'écran affiche la distance en vert, la barre est vide et le radar se tait.
2. Approcher lentement le livre. À 1 m, les premiers bips arrivent, bien espacés, et la barre commence à se remplir.
3. Continuer : les bips se rapprochent. À partir de 50 cm, le nombre et la barre passent au jaune.
4. À 10 cm, tout devient rouge et le son est continu.
5. Reculer le livre : les bips reviennent, de plus en plus espacés, puis le silence.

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
