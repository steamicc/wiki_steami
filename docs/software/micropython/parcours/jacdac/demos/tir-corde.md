---
title: 'Tir à la corde'
sidebar_label: 'Tir à la corde'
sidebar_position: 32
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : deux joueurs tirent sur une corde de lumière en appuyant sur des boutons.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap -->

# Tir à la corde

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Deux joueurs tirent sur une corde de lumière. Le joueur rouge tape sur le bouton carré, le joueur bleu appuie sur le bouton rotatif. La bande est rouge d'un côté et bleue de l'autre, avec un nœud blanc entre les deux, que chaque appui pousse d'une LED vers l'adversaire. Le premier qui remplit toute la bande de sa couleur gagne.

<video src="/img/software/jacdac/tir-corde.webm" poster="/img/software/jacdac/tir-corde.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : après le décompte, les appuis des deux joueurs déplacent le nœud blanc, puis la bande prend la couleur du vainqueur"></video>

## Matériel

- [bouton carré et bouton rotatif](../boutons.md) (Keycap Button et Rotary Button) ;
- [module RGB Strip](../bande.md) et une bande de LED ;
- [module Power](../power.md) avec son chargeur.

Le joueur rouge se place au début de la bande, du côté du module. Régler `LONGUEUR` sur le nombre de LED de la bande, 75 au plus. Après une victoire, un appui sur l'un des deux boutons relance une partie.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-tir-corde/main.py

```

**Dossier** : <LienSample id="communication/jacdac-tir-corde" />.

## Comment ça marche

- `jouer()` place le nœud au milieu, puis affiche 3, 2, 1 avec un bip à chaque chiffre.
- `get_presses()` donne le nombre d'appuis depuis son appel précédent. Un premier appel pour chaque bouton, avant « TIREZ ! », écarte les appuis faits pendant le décompte.
- Toutes les 20 ms, le nœud avance du nombre d'appuis rouges moins le nombre d'appuis bleus. `tracer()` ne redessine la bande que s'il a bougé.
- La partie finit quand un joueur a pris `LONGUEUR - depart` LED d'avance, soit 15 avec 30 LED. La distance est la même des deux côtés, que `LONGUEUR` soit paire ou impaire.
- Après la victoire, quatre notes puis une seconde de pause laissent le temps d'arrêter de taper. Le bloc `finally` éteint la bande quand le programme s'arrête.

## Pour aller plus loin

- Pour des parties plus courtes, ajouter `2 * avance` au nœud : chaque appui vaut alors deux LED.
- Aider un joueur débutant en comptant ses appuis double, avant de retrancher ceux de l'adversaire.
