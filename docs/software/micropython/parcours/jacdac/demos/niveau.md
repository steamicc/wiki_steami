---
title: 'Niveau à bulle'
sidebar_label: 'Niveau à bulle'
sidebar_position: 19
description: "Démo Jacdac sur la carte STeaMi en MicroPython : une bulle à l'écran suit l'inclinaison du module Accelerometer."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Niveau à bulle

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

L'écran devient un niveau de maçon. Une bulle va vers le côté le plus haut du module, et devient verte quand la surface est horizontale, à 2 degrés près. L'écran affiche aussi l'inclinaison. Le module se pose sur une table, un livre ou un cadre, au bout de son câble.

<video src="/img/software/jacdac/niveau.webm" poster="/img/software/jacdac/niveau.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la bulle suit l'inclinaison du module, puis devient verte quand il est horizontal"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer).

Tenir le module dans le même sens que l'écran, texte lisible. Sans le module, la bulle disparaît et l'écran affiche « Module absent ».

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-niveau/main.py

```

**Dossier** : <LienSample id="communication/jacdac-niveau" />.

## Comment ça marche

- `capteur.read()` donne les trois forces. À plat, toute la pesanteur est sur `z` ; en penchant le module, une partie passe sur `x` et `y`.
- `inclinaison()` calcule l'angle avec l'horizontale à partir de ces trois forces.
- `placer()` déplace la bulle du côté opposé à la force, donc vers le haut, et la garde dans le cadran. `BORD` vaut 0,5 g : une pente de 30 degrés envoie la bulle au bord.
- `x != x` n'est vrai que pour `nan` : c'est ainsi que le programme voit que le module est débranché.

## Pour aller plus loin

- Rendre le niveau plus sensible : baisser `BORD`.
- Ajouter un [vibreur](../vibreur.md) qui signale la position horizontale, pour régler un objet sans voir l'écran.
