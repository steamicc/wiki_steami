---
title: Course à deux joueurs
sidebar_label: Course
sidebar_position: 5
description: "Démo Jacdac sur la carte STeaMi en MicroPython : deux joueurs, deux boutons, une course d'appuis sur l'anneau de LED et l'écran."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Course à deux joueurs

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Deux joueurs, deux boutons : le joueur rouge tape sur le bouton carré, le joueur bleu appuie sur le bouton rotatif. Après le compte à rebours, chaque appui fait avancer la lumière du joueur sur l'anneau de LED et sa barre sur l'écran. Le premier à 30 appuis gagne. Un appui de l'un ou l'autre relance une course.

<video src="/img/software/jacdac/course.webm" poster="/img/software/jacdac/course.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : les deux barres et les deux lumières avancent à chaque appui, puis le rouge gagne"></video>

## Matériel

- [bouton carré et bouton rotatif](../boutons.md) (Keycap Button, Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

Les câbles Jacdac permettent d'écarter les joueurs, chacun son bouton.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-course/main.py

```

**Dossier** : <LienSample id="communication/jacdac-course" />.

## Comment ça marche

- `get_presses()` rend le nombre d'appuis depuis la dernière lecture : aucun appui n'est perdu, même quand le joueur tape plus vite que la boucle ne tourne.
- La lumière de chaque joueur est à la position `appuis % 8` sur l'anneau. Quand les deux joueurs sont sur la même LED, le rouge et le bleu se mélangent en violet.
- Les barres de l'écran se remplissent proportionnellement : `largeur * appuis // 30`.
- Les appels à `get_presses()` juste avant le départ remettent les compteurs à zéro : un appui pendant le compte à rebours ne compte pas.
- `is_connected()`, appelé sur chaque module avant la première course, les fait chercher sur le bus : cela prend plus d'une demi-seconde, et les premiers appuis seraient perdus.

:::tip[Sans Jacdac, il faudrait…]

Tirer deux fils assez longs pour écarter les joueurs, et compter les appuis de chaque bouton sans en perdre, par une interruption par bouton. Chaque module Jacdac signale ses appuis, la bibliothèque les compte en arrière-plan, et le programme les relève quand il veut.

:::

## Pour aller plus loin

- Changer la longueur de la course dans `ARRIVEE`.
- Ajouter un faux départ : un appui pendant le compte à rebours donne la victoire à l'autre joueur.
