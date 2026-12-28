---
title: Partition à deux mains
sidebar_position: 16
description: "Démo Jacdac sur la carte STeaMi en MicroPython : composer une mélodie de huit notes avec deux curseurs, l'un pour la note, l'autre pour la durée, et la rejouer."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Partition à deux mains

![Un personnage accroche une note à une grande partition ; un autre la joue au piano](/img/software/jacdac/demo-partition-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Composer une mélodie de 8 notes avec deux curseurs : l'un choisit la note, de do à do aigu, l'autre sa durée, croche, noire ou blanche, et l'écran les affiche. Le bouton carré ajoute la note à la partition et la fait entendre ; chaque note enregistrée allume une LED de l'anneau, à la couleur de sa hauteur. Un appui sur le bouton rotatif joue toute la partition, LED après LED. Une neuvième note commence une nouvelle partition.

Au démarrage, l'écran demande de bouger le curseur des notes, puis celui des durées : le programme sait ainsi lequel est lequel.

<video src="/img/software/jacdac/partition.webm" poster="/img/software/jacdac/partition.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : les deux curseurs choisissent des notes, chacune allume une LED, puis la partition est jouée"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- [bouton carré et bouton rotatif](../boutons.md) (Keycap Button, Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, deux curseurs, le bouton carré, le bouton rotatif et l'anneau de LED sont sur un même câble. Les deux curseurs règlent la note et sa durée, affichées à l'écran. Le bouton carré ajoute la note, et une LED de plus s'allume à sa couleur. Le bouton rotatif joue la partition, et la LED de la note jouée devient blanche](/img/diagrams/jacdac-partition.svg)](pathname:///img/diagrams/jacdac-partition.svg)

1. Brancher les cinq modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser les deux curseurs côte à côte et décider lequel donnera les notes. Une étiquette sur chacun aide à s'en souvenir.
3. Lancer le programme. Quand l'écran affiche « Bouger le curseur des notes », faire glisser ce curseur d'un bout à l'autre : un tout petit mouvement ne suffit pas.
4. Quand l'écran affiche « Bouger le curseur des durées », faire glisser l'autre.

## Essayer

1. Régler la note avec le premier curseur, puis sa durée avec le second. L'écran affiche par exemple « Sol » et « Noire ».
2. Appuyer sur le bouton carré : la note sonne, une LED s'allume et l'écran affiche « 1/8 notes ».
3. Ajouter d'autres notes. Pour le début d'« Au clair de la lune » : Do, Do, Do, Ré en noires, puis Mi, Ré en blanches.
4. Appuyer sur le bouton rotatif : la partition joue, et la LED de la note en cours devient blanche.
5. Continuer jusqu'à « 8/8 notes ». Un appui de plus sur le bouton carré efface tout et enregistre la première note d'une nouvelle partition.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-partition/main.py

```

**Dossier** : <LienSample id="communication/jacdac-partition" />.

## Comment ça marche

- `Slider.choose()` attache chaque objet au curseur que l'on bouge (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- La partition est une liste de couples `(note, durée)`, 8 au plus : une note par LED de l'anneau.
- Les durées valent 150, 300 et 600 ms. À la lecture, chaque note sonne 90 % de sa durée : le court silence qui reste sépare deux notes identiques.
- Les huit couleurs vont du rouge pour le do grave au violet pour le do aigu : la partition se lit aussi sur l'anneau.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, un bouton, un codeur rotatif et un ruban de LED, et retenir quel potentiomètre règle quoi. Les cinq modules partagent un même câble, et les deux curseurs identiques se distinguent en les bougeant au démarrage.

:::

## Pour aller plus loin

- Ajouter des silences : une position du curseur des notes qui n'en joue aucune.
- Rejouer la partition en boucle tant que le bouton rotatif est appuyé.
