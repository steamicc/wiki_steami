---
title: Mélangeur de couleurs
sidebar_position: 17
description: "Démo Jacdac sur la carte STeaMi en MicroPython : doser le rouge, le vert et le bleu avec deux curseurs et le bouton rotatif, et voir le mélange sur l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac melangeur -->

# Mélangeur de couleurs

![Trois personnages éclairent un mur en rouge, en vert et en bleu ; au centre, les trois lumières donnent du blanc](/img/software/jacdac/demo-melangeur-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Fabriquer une couleur avec ses trois composantes, comme le fait un écran ou une LED : un curseur dose le rouge, l'autre le vert, et le bouton rotatif le bleu. L'anneau de LED montre la couleur obtenue, et l'écran les trois doses, en barres et en nombres de 0 à 255. À essayer : rouge et vert, vert et bleu, les trois à fond.

L'écran de la carte n'affiche que 16 couleurs : il montre les doses, l'anneau montre le mélange.

<video src="/img/software/jacdac/melangeur.webm" poster="/img/software/jacdac/melangeur.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : les deux curseurs et le bouton rotatif dosent le rouge, le vert et le bleu, et l'anneau montre le mélange"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, deux curseurs, le bouton rotatif et l'anneau de LED sont sur un même câble. Les curseurs dosent le rouge et le vert, le bouton rotatif le bleu. Rouge et vert donnent du jaune, vert et bleu du cyan, rouge et bleu du magenta, et les trois à fond du blanc](/img/diagrams/jacdac-melangeur.svg)](pathname:///img/diagrams/jacdac-melangeur.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser les deux curseurs côte à côte et décider lequel dosera le rouge. Une étiquette sur chacun aide à s'en souvenir.
3. Lancer le programme. Quand l'écran affiche « Bouger le curseur du rouge », faire glisser ce curseur d'un bout à l'autre : un tout petit mouvement ne suffit pas.
4. Quand l'écran affiche « Bouger le curseur du vert », faire glisser l'autre. Les trois barres apparaissent.

## Essayer

1. Mettre les deux curseurs à zéro : le bleu est à zéro au départ, donc l'anneau s'éteint.
2. Pousser le curseur du rouge : sa barre se remplit, et l'anneau devient rouge.
3. Tourner le bouton rotatif vers la droite : le bleu augmente à chaque cran. Il est à fond au bout d'un tour.
4. Essayer les mélanges du tableau.
5. Laisser le rouge à fond, sans bleu, et monter le vert peu à peu : l'anneau passe du rouge à l'orange, puis au jaune.

| Rouge  | Vert   | Bleu   | Couleur de l'anneau |
| ------ | ------ | ------ | ------------------- |
| à fond | à fond | zéro   | jaune               |
| zéro   | à fond | à fond | cyan                |
| à fond | zéro   | à fond | magenta             |
| à fond | à fond | à fond | blanc               |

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
