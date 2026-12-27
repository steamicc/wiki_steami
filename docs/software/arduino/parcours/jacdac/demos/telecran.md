---
title: Télécran
sidebar_position: 14
description: "Démo Jacdac sur la carte STeaMi en Arduino : dessiner sur l'écran rond avec deux curseurs identiques, un pour chaque direction."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap télécran Télécran telecran -->

# Télécran

![Deux personnages tournent chacun un bouton d'un grand écran à dessin ; une maison y est tracée d'un seul trait](/img/software/jacdac/demo-telecran-banniere.webp)

Le jouet à dessin, avec deux curseurs : l'un déplace le crayon de gauche à droite, l'autre de haut en bas, et le trait reste sur l'écran. La feuille est tout l'écran rond : au bord, le crayon suit le cercle. Le bouton carré efface le dessin.

<video src="/img/software/jacdac/telecran.webm" poster="/img/software/jacdac/telecran.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : les deux curseurs dessinent une fleur, le bouton carré l'efface, puis un cercle commence"></video>

Les deux curseurs sont identiques. Au démarrage, l'écran demande de bouger le curseur horizontal, puis le vertical : le croquis sait ainsi lequel est lequel, quel que soit leur ordre sur le câble.

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- [bouton carré](../boutons.md) (Keycap Button).

## Montage

[![La carte, deux curseurs et le bouton carré sont sur un même câble. Le curseur horizontal seul trace un trait couché, le vertical seul un trait debout, les deux ensemble une courbe. Le bouton carré efface le dessin](/img/diagrams/jacdac-telecran.svg)](pathname:///img/diagrams/jacdac-telecran.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser un curseur couché, pour aller de gauche à droite, et l'autre debout, pour aller de haut en bas.
3. Lancer le croquis. Quand l'écran affiche « Bouger le curseur horizontal », faire glisser le curseur couché d'un bout à l'autre : un tout petit mouvement ne suffit pas.
4. Quand l'écran affiche « Bouger le curseur vertical », faire glisser l'autre. Un cercle gris apparaît : c'est le bord de la feuille.
5. Si le crayon part dans le mauvais sens, tourner ce curseur d'un demi-tour sur la table.

## Essayer

1. Bouger un seul curseur : le trait est bien droit, couché ou debout.
2. Bouger les deux en même temps : le trait penche ou devient une courbe.
3. Pousser le curseur vertical à fond, puis faire glisser l'horizontal d'un bout à l'autre : le trait suit le bord rond de l'écran.
4. Appuyer sur le bouton carré : le dessin s'efface. Le crayon repart de l'endroit où il était.
5. Dessiner une maison ou un escalier, sans lever le crayon.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-telecran/jacdac-telecran.ino

```

<EssayerExemple id="communication/jacdac-telecran" source="sample" />

## Comment ça marche

- `horizontal.choose(texte)` attend qu'un curseur bouge et attache l'objet à ce curseur-là. `vertical.choose()` ne peut plus prendre le premier curseur (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- Les deux positions, de 0 à 100 %, donnent le point du crayon. Le théorème de Pythagore donne la hauteur du disque à cet endroit, que le crayon ne dépasse pas.
- Le croquis trace une ligne entre le point précédent et le nouveau avec `line()`, et ne l'efface jamais. `showRows(y, h)` n'envoie que les lignes de ce trait : avec une image complète à chaque fois, le crayon serait en retard sur la main.
- Rien n'est envoyé à l'écran tant que le crayon ne bouge pas.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres sur deux entrées analogiques et noter laquelle est la verticale. Avec Jacdac, les deux modules identiques se branchent sans réglage, et le croquis les distingue quand on les bouge.

:::

## Pour aller plus loin

- Changer la couleur du trait avec un bouton rotatif.
- Effacer en secouant la carte, comme le vrai jouet, avec l'accéléromètre de la carte.
