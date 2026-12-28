---
title: 'Niveau à bulle'
sidebar_label: 'Niveau à bulle'
sidebar_position: 19
description: "Démo Jacdac sur la carte STeaMi en MicroPython : une bulle à l'écran suit l'inclinaison du module Accelerometer."
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# Niveau à bulle

![Deux personnages tiennent une planche ; dessus, la bulle d'un niveau est bien au centre](/img/software/jacdac/demo-niveau-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

L'écran devient un niveau de maçon. Une bulle va vers le côté le plus haut du module, et devient verte quand la surface est horizontale, à 2 degrés près. L'écran affiche aussi l'inclinaison. Le module se pose sur une table, un livre ou un cadre, au bout de son câble.

<video src="/img/software/jacdac/niveau.webm" poster="/img/software/jacdac/niveau.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : la bulle suit l'inclinaison du module, puis devient verte quand il est horizontal"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer).

## Montage

[![La carte et l'accéléromètre sont reliés par un câble. Module à plat : bulle verte au milieu, 0 degré. Côté droit un peu levé : bulle jaune vers la droite, 15 degrés. Côté droit levé de 30 degrés : bulle jaune au bord du cadran](/img/diagrams/jacdac-niveau.svg)](pathname:///img/diagrams/jacdac-niveau.svg)

1. Brancher l'accéléromètre sur le connecteur Jacdac de la carte. Si l'écran affiche « Module absent » et qu'il n'y a pas de bulle, vérifier le câble.
2. Poser la carte et le module côte à côte, dans le même sens : le texte du module et celui de l'écran se lisent tous les deux à l'endroit.

## Essayer

1. Poser le module à plat sur la table. Si elle est horizontale, la bulle est verte, au milieu du petit cercle, et l'écran affiche « 0° », « 1° » ou « 2° ».
2. Soulever un peu le côté droit du module. La bulle part vers la droite, devient jaune, et le nombre de degrés augmente.
3. Soulever les autres côtés, l'un après l'autre : la bulle va toujours vers le côté le plus haut. À partir de 30 degrés, elle reste contre le bord du cadran.
4. Poser le module sur un livre et glisser des feuilles de papier sous le côté le plus bas, jusqu'à ce que la bulle devienne verte : le livre est de niveau.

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
