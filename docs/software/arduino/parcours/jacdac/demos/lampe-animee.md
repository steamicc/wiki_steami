---
title: Lampe animée
sidebar_position: 1
description: "Démo Jacdac sur la carte STeaMi en Arduino : cinq animations sur l'anneau de LED, réglées avec un bouton, un curseur et la main au-dessus du capteur de lumière."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap animee -->

# Lampe animée

Une lampe qui se règle à la main. L'anneau de LED joue cinq animations : arc-en-ciel qui tourne, comète, respiration, feu de camp et gyrophare. Le bouton carré passe à l'animation suivante, le curseur règle la vitesse, et la main au-dessus du capteur de lumière baisse la luminosité. L'écran affiche le nom de l'animation et la vitesse.

<video src="/img/software/jacdac/lampe-animee.webm" poster="/img/software/jacdac/lampe-animee.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : l'anneau joue l'arc-en-ciel, la comète, la respiration, le feu de camp puis le gyrophare ; le curseur change la vitesse et le bouton carré l'animation"></video>

## Matériel

- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button) ;
- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor).

Sans curseur, la vitesse reste moyenne ; sans capteur de lumière, la luminosité ne change pas.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-lampe-animee/jacdac-lampe-animee.ino

```

<EssayerExemple id="communication/jacdac-lampe-animee" source="sample" />

## Comment ça marche

- La fonction `couleurLed(i)` calcule la couleur de la LED `i` pour l'étape en cours. `animer()` les prépare toutes avec `setPixel()`, puis envoie l'anneau d'un coup avec `show()`. Chaque tour de boucle avance d'une étape.
- `wasPressed()` dit si le bouton a été appuyé depuis la dernière lecture : un appui n'est jamais perdu, même pendant une animation.
- La position du curseur, de 0 à 100 %, donne la pause entre deux étapes : 200 ms en bas, 10 ms en haut.
- Le niveau de lumière règle `setBrightness()` entre 3 et 33 % : l'anneau n'est jamais à pleine puissance. La luminosité n'est envoyée que si la lumière passe dans une autre tranche de 5 % (de 14 à 15 %, par exemple).
- L'écran n'est redessiné que si l'animation ou la vitesse change : l'envoyer à chaque étape ralentirait l'animation.

:::tip[Sans Jacdac, il faudrait…]

Câbler quatre composants sur quatre broches différentes : un ruban de LED adressables et son signal de commande au timing précis, un bouton avec sa résistance, un potentiomètre sur une entrée analogique et une photorésistance avec son pont diviseur. Ici, quatre modules sur un même câble, et quatre lignes pour les créer.

:::

## Pour aller plus loin

- Ajouter une sixième animation : un nom de plus dans `NOMS`, `NB_ANIMATIONS` à 6 et un `if` de plus dans `couleurLed()`.
- Inverser l'effet de la main : plus elle cache le capteur, plus l'anneau brille, comme une veilleuse.
