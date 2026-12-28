---
title: 'Canne vibrante'
sidebar_label: 'Canne vibrante'
sidebar_position: 38
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : des vibrations de plus en plus rapprochées guident un joueur qui a les yeux fermés.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Haptic -->

# Canne vibrante

![Un personnage aux yeux bandés avance avec une canne vers un mur de coussins ; un autre marche derrière lui](/img/software/jacdac/demo-canne-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un joueur ferme les yeux et avance avec le sonar pointé devant lui. Plus un obstacle est proche, plus les vibrations sont rapprochées et fortes. Au-delà de 150 cm, rien ne vibre ; à moins de 20 cm, la vibration est presque continue. L'écran montre la distance à la personne qui guide. Le bouton **A** met en pause, puis reprend.

<video src="/img/software/jacdac/canne.webm" poster="/img/software/jacdac/canne.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : un obstacle approche, la barre se remplit du vert au rouge et le vibreur s'emballe, puis l'obstacle s'éloigne"></video>

:::note Essayé avec des modules simulés

Les essais avec les vrais modules restent à faire : des réglages peuvent encore changer.

:::

## Matériel

- [capteur de distance](../sonar.md) (Sonar Sensor), pointé vers l'avant ;
- [vibreur](../vibreur.md) (Haptic Output), dans la main ;
- le bouton A de la carte.

:::warning Un jeu, pas une aide

La canne sert à jouer à deux, dans une pièce dégagée, avec un guide. Elle ne convient pas à de vrais déplacements : le sonar peut manquer un obstacle mou, fin ou de biais.

:::

## Montage

[![La carte, le capteur de distance et le vibreur sont sur un même câble. À plus de 150 cm, aucune vibration. À 100 cm, en vert, elles sont lentes et faibles. À 50 cm, en jaune, plus rapides et plus fortes. À moins de 20 cm, en rouge, presque continues](/img/diagrams/jacdac-canne.svg)](pathname:///img/diagrams/jacdac-canne.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Donner au joueur le capteur dans une main et le vibreur dans l'autre. Le guide tient la carte et marche à côté de lui, sans tirer sur les câbles.
3. Dégager la pièce : rien au sol, ni marche ni câble.

## Jouer

1. Commencer les yeux ouverts, face à un mur, à plus de 150 cm. L'écran affiche « Rien à 150 cm » et rien ne vibre.
2. Avancer lentement vers le mur. Les vibrations commencent, lentes et faibles, puis se rapprochent. La distance s'affiche en vert, puis en jaune à partir de 75 cm.
3. S'arrêter à moins de 20 cm : la vibration est presque continue et la distance est en rouge.
4. Le joueur ferme maintenant les yeux et cherche le mur avec les vibrations. Le guide lit l'écran et l'arrête avant tout choc.
5. Pour faire une pause, appuyer sur le bouton A : un bip sonne et l'écran affiche « Pause : A ». Un second appui, avec un bip plus aigu, reprend le jeu.
6. Si deux bips graves se répètent, s'arrêter : un module est débranché. L'écran affiche « Sonar absent » ou « Vibreur absent ».

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-canne/main.py

```

**Dossier** : <LienSample id="communication/jacdac-canne" />.

## Comment ça marche

- `rythme()` donne l'intervalle entre deux vibrations et leur force : 900 ms et 40 % à 150 cm, 160 ms et 100 % à 20 cm.
- Si le sonar ou le vibreur est débranché, deux bips graves sonnent toutes les 2 secondes. Le silence ferait croire que la voie est libre.
- La distance affichée ne change que tous les 5 cm (`PAS_ECRAN`), pour rester lisible.
- Le bloc `finally` arrête la vibration quand le programme s'arrête.

## Pour aller plus loin

- Baisser `LOIN` à 80 pour jouer dans une petite pièce.
- Remplacer les vibrations par des bips et comparer : quel signal est le plus facile à suivre ?
