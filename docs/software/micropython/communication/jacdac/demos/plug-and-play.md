---
title: Plug and play
sidebar_position: 2
description: "Démo Jacdac sur la carte STeaMi en MicroPython : brancher les modules pendant que le programme tourne, chacun ajoute son effet à l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Plug and play

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Le programme tourne, et les modules se branchent au fur et à mesure. L'écran liste les six modules du kit A : en vert ceux qui sont branchés, en gris les autres. Dès qu'un module arrive, il ajoute son effet à l'anneau de LED, sans relancer le programme :

- le curseur choisit le nombre de LED allumées ;
- le bouton rotatif change la couleur ;
- le capteur de lumière règle la luminosité ;
- l'aimant approché du capteur d'aimant rend l'anneau rouge ;
- un appui sur le bouton carré fait un flash blanc.

Pour la démonstration, lancer le programme avec l'anneau seul, puis brancher les modules un par un. Au démarrage, chaque module absent écrit une ligne `J01` dans la console : c'est attendu.

## Matériel

Les six modules du kit A : [anneau de LED](../anneau.md), [curseur](../curseur.md), [bouton rotatif et bouton carré](../boutons.md), [capteur de lumière](../lumiere.md) et [capteur d'aimant](../aimant.md), plus un aimant.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-plug-and-play/main.py

```

**Dossier** : <LienSample id="communication/jacdac-plug-and-play" />.

## Comment ça marche

- Les six objets sont créés au démarrage, même pour les modules absents : créer un objet ne bloque pas le programme.
- `is_connected()` dit si chaque module répond. Le programme compare la liste des modules présents à celle du tour précédent et ne redessine l'écran que si elle a changé.
- Un module absent renvoie `nan`, et `nan` n'est égal à rien, pas même à lui-même : le test `position == position` est faux sans curseur, et l'effet du curseur ne s'applique pas.
- Le flash blanc dure quatre tours de boucle de 50 ms : le compteur `flash` décompte les tours.

:::tip[Sans Jacdac, il faudrait…]

Décider avant de lancer le programme quels composants sont câblés. Un fil débranché d'une planche d'essai laisse une entrée en l'air, qui donne des valeurs au hasard au lieu d'une absence. Un module Jacdac se présente lui-même sur le bus quand il arrive : la bibliothèque sait s'il est là.

:::

## Pour aller plus loin

- Débrancher un module pendant que le programme tourne : son nom repasse en gris et son effet disparaît.
- Changer l'effet d'un module, par exemple faire tourner les LED avec le bouton rotatif au lieu de changer la couleur.
