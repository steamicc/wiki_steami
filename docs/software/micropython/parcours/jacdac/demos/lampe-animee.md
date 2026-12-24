---
title: Lampe animée
sidebar_position: 1
description: "Démo Jacdac sur la carte STeaMi en MicroPython : cinq animations sur l'anneau de LED, réglées avec un bouton, un curseur et la main au-dessus du capteur de lumière."
---

<!-- cspell:ignore Jacdac jacdac Keycap animee -->

# Lampe animée

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Une lampe qui se règle à la main. L'anneau de LED joue cinq animations : arc-en-ciel qui tourne, comète, respiration, feu de camp et gyrophare. Le bouton carré passe à l'animation suivante, le curseur règle la vitesse, et la main au-dessus du capteur de lumière baisse la luminosité. L'écran affiche le nom de l'animation et la vitesse.

<video src="/img/software/jacdac/lampe-animee.webm" poster="/img/software/jacdac/lampe-animee.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : l'anneau joue l'arc-en-ciel, la comète, la respiration, le feu de camp puis le gyrophare ; le curseur change la vitesse et le bouton carré l'animation"></video>

## Matériel

- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button) ;
- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor).

Sans curseur, la vitesse reste moyenne ; sans capteur de lumière, la luminosité ne change pas.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-lampe-animee/main.py

```

**Dossier** : <LienSample id="communication/jacdac-lampe-animee" />.

## Comment ça marche

- La fonction `image(animation, t)` calcule la couleur de chacune des 8 LED pour l'étape `t`, avec `set_pixel()`, puis envoie tout l'anneau d'un coup avec `show()`. Chaque tour de boucle avance d'une étape.
- `was_pressed()` dit si le bouton a été appuyé depuis la dernière lecture : un appui n'est jamais perdu, même pendant une animation.
- La position du curseur, de 0 à 100 %, donne la pause entre deux étapes : 200 ms en bas, 10 ms en haut.
- Le niveau de lumière règle `set_brightness()` entre 3 et 33 % : l'anneau n'est jamais à pleine puissance. La luminosité n'est envoyée que si la lumière change de tranche de 5 % (de 0 à 4 %, de 5 à 9 %…).
- L'écran n'est redessiné que si l'animation ou la vitesse change : un envoi d'image prend environ 74 ms, ce qui ralentirait l'animation.

:::tip[Sans Jacdac, il faudrait…]

Câbler quatre composants sur quatre broches différentes : un ruban de LED adressables et son signal de commande au timing précis, un bouton avec sa résistance, un potentiomètre sur une entrée analogique et une photorésistance avec son pont diviseur. Ici, quatre modules sur un même câble, et quatre lignes pour les créer.

:::

## Pour aller plus loin

- Ajouter une sixième animation : un nom de plus dans `NOMS` et une branche de plus dans `image()`.
- Inverser l'effet de la main : plus elle cache le capteur, plus l'anneau brille, comme une veilleuse.
