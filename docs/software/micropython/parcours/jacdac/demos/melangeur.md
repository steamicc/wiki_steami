---
title: Mélangeur de couleurs
sidebar_position: 17
description: "Démo Jacdac sur la carte STeaMi en MicroPython : doser le rouge, le vert et le bleu avec deux curseurs et le bouton rotatif, et voir le mélange sur l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac melangeur -->

# Mélangeur de couleurs

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Fabriquer une couleur avec ses trois composantes, comme le fait un écran ou une LED : un curseur dose le rouge, l'autre le vert, et le bouton rotatif le bleu. L'anneau de LED montre la couleur obtenue, et l'écran les trois doses, en barres et en nombres de 0 à 255. À essayer : rouge et vert, vert et bleu, les trois à fond.

L'écran de la carte n'affiche que 16 couleurs : il montre les doses, l'anneau montre le mélange.

<video src="/img/software/jacdac/melangeur.webm" poster="/img/software/jacdac/melangeur.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : les deux curseurs et le bouton rotatif dosent le rouge, le vert et le bleu, et l'anneau montre le mélange"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

Au démarrage, l'écran demande de bouger le curseur du rouge, puis celui du vert.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-melangeur/main.py

```

**Dossier** : <LienSample id="communication/jacdac-melangeur" />.

## Comment ça marche

- Les positions des curseurs, de 0 à 100 %, deviennent des doses de 0 à 255 : `int(position * 255 / 100)`.
- Le bleu suit les crans tournés depuis le tour précédent, bloqué entre 0 et 20 crans, un tour de molette : tourner au-delà ne fait plus rien, et revenir en arrière baisse le bleu tout de suite.
- `fill()` allume tout l'anneau de la couleur `(rouge, vert, bleu)`.
- L'anneau et l'écran ne sont mis à jour que si une dose a assez changé, par pas de 8 : l'écran ne ralentit pas la lecture des curseurs.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, un codeur rotatif et une LED de couleur avec ses trois résistances, ou un ruban de LED. Les quatre modules partagent un même câble, sans résistance à calculer.

:::

## Pour aller plus loin

- Afficher la couleur en hexadécimal, comme dans une page web : `'#%02X%02X%02X' % tuple(doses)`.
- Tirer une couleur au hasard et la faire retrouver.
