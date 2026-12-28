---
title: Lampe animée
sidebar_position: 1
description: "Démo Jacdac sur la carte STeaMi en MicroPython : cinq animations sur l'anneau de LED, réglées avec un bouton, un curseur et la main au-dessus du capteur de lumière."
---

<!-- cspell:ignore Jacdac jacdac Keycap animee -->

# Lampe animée

![Un personnage passe la main au-dessus d'une lampe ronde d'où sortent des volutes de couleur ; un autre l'admire](/img/software/jacdac/demo-lampe-animee-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Une lampe qui se règle à la main. L'anneau de LED joue cinq animations : arc-en-ciel qui tourne, comète, respiration, feu de camp et gyrophare. Le bouton carré passe à l'animation suivante, le curseur règle la vitesse, et la main au-dessus du capteur de lumière baisse la luminosité. L'écran affiche le nom de l'animation et la vitesse.

<video src="/img/software/jacdac/lampe-animee.webm" poster="/img/software/jacdac/lampe-animee.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : l'anneau joue l'arc-en-ciel, la comète, la respiration, le feu de camp puis le gyrophare ; le curseur change la vitesse et le bouton carré l'animation"></video>

## Matériel

- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button) ;
- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor).

Sans curseur, la vitesse reste moyenne ; sans capteur de lumière, la luminosité ne change pas.

## Montage

[![La carte, l'anneau de LED, le bouton carré, le curseur et le capteur de lumière sont sur un même câble. Chaque appui sur le bouton carré passe à l'animation suivante : arc-en-ciel, comète, respiration, feu de camp, gyrophare, puis de nouveau arc-en-ciel](/img/diagrams/jacdac-lampe-animee.svg)](pathname:///img/diagrams/jacdac-lampe-animee.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser le capteur de lumière à découvert, un peu à l'écart de l'anneau, pour qu'il mesure la lumière de la pièce.
3. Mettre le curseur vers le milieu, puis lancer le programme.

## Essayer

1. Au départ, les couleurs de l'arc-en-ciel tournent sur l'anneau. L'écran affiche « Arc-en-ciel » et une barre pour la vitesse.
2. Faire glisser le curseur d'un bout à l'autre : l'animation ralentit ou accélère, et la barre suit.
3. Appuyer sur le bouton carré : l'écran affiche « Comète », et une LED blanche tourne avec sa traîne bleue.
4. Approcher la main du capteur de lumière : l'anneau baisse, sans s'éteindre. Retirer la main : il remonte.
5. Appuyer encore pour voir « Respiration », « Feu de camp » et « Gyrophare ». L'appui suivant ramène à l'arc-en-ciel.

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
