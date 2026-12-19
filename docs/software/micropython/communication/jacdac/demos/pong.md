---
title: Pong
sidebar_position: 10
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un Pong à un joueur sur l'écran rond, avec le curseur comme manette et les vies sur l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Pong

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Un Pong à un joueur sur l'écran de la carte, avec le curseur comme manette : il déplace la raquette en bas du terrain. La balle rebondit sur les trois autres bords ; chaque renvoi rapporte un point et accélère la balle. Une balle manquée coûte une vie : les vies restantes sont les LED rouges de l'anneau. Après la troisième, un appui sur le bouton carré relance une partie.

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-pong/main.py

```

**Dossier** : <LienSample id="communication/jacdac-pong" />.

## Comment ça marche

- Le terrain est le carré qui tient dans l'écran rond : son côté vaut 7/10 de la largeur de l'écran.
- La position du curseur, de 0 à 100 %, place la raquette entre les bords gauche et droit du terrain.
- La balle avance de `(vx, vy)` à chaque image. Un rebond change le signe d'une des deux vitesses ; un renvoi par la raquette les multiplie aussi par 1,08.
- Chaque image est redessinée entière puis envoyée par `show()`, en 74 ms environ : le jeu tourne à une dizaine d'images par seconde.

:::tip[Sans Jacdac, il faudrait…]

Câbler un potentiomètre sur une entrée analogique et un ruban de LED pour les vies. Le curseur Jacdac devient une manette, tenue dans la main au bout de son câble.

:::

## Pour aller plus loin

- Rétrécir la raquette à chaque dizaine de points.
- Jouer à deux, avec un second curseur et une raquette en haut du terrain (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
