---
title: "L'œuf à porter"
sidebar_label: "L'œuf à porter"
sidebar_position: 30
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : porter un accéléromètre dans une cuillère pendant 30 secondes sans le secouer.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# L'œuf à porter

![Un personnage concentré porte un œuf dans une cuillère ; un autre pleure le sien, cassé par terre](/img/software/jacdac/demo-oeuf-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Porter le module accéléromètre comme un œuf dans une cuillère, pendant 30 secondes, sans le secouer. L'œuf a 8 points de solidité, les 8 LED vertes de l'anneau. Un petit choc en retire un, un gros choc trois, et le vibreur vibre : l'œuf se fend. S'il tombe, il est cassé tout de suite. Au bout des 30 secondes, l'œuf est sauvé. Secouer le module lance la partie suivante.

<video src="/img/software/jacdac/oeuf.webm" poster="/img/software/jacdac/oeuf.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : le compte à rebours défile, des chocs fêlent l'œuf et éteignent des LED vertes de l'anneau, puis une chute le casse et l'écran affiche CASSÉ"></video>

## Matériel

- [accéléromètre](../accelerometre.md) (Accelerometer) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [vibreur](../vibreur.md) (Haptic Output) ;
- une grande cuillère.

:::warning Rattraper le module

Le jeu se joue avec le module au bout d'une cuillère : le rattraper s'il tombe.

:::

## Montage

[![La carte, l'accéléromètre, le vibreur et l'anneau de LED sont sur un même câble. L'anneau montre la solidité de l'œuf : 8 LED vertes au départ, 7 après un petit choc, 5 après un gros choc. Après une chute, l'œuf est cassé et l'anneau devient rouge](/img/diagrams/jacdac-oeuf.svg)](pathname:///img/diagrams/jacdac-oeuf.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser l'accéléromètre dans la cuillère, sans l'attacher. Laisser assez de câble pour qu'il ne tire pas sur le module.
3. Choisir un parcours sans obstacle.

## Jouer

1. Tenir la cuillère dans une main et la carte dans l'autre.
2. Lancer le programme : le compte à rebours, 3, 2, 1, démarre tout de suite.
3. Marcher sans secouer la cuillère. L'écran affiche les secondes qui restent.
4. À chaque choc, des LED s'éteignent, le vibreur vibre et le buzzer sonne. Plus le choc est fort, plus la vibration est longue.
5. Au bout de 30 secondes, l'écran affiche « SAUVÉ ! ». Si toutes les LED sont éteintes avant, il affiche « CASSÉ » et l'anneau devient rouge.
6. Secouer l'accéléromètre pour lancer une autre partie.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-oeuf/main.py

```

**Dossier** : <LienSample id="communication/jacdac-oeuf" />.

## Comment ça marche

- `strength()` donne la force mesurée, 1 g au repos. L'écart avec 1 est le choc : au-delà de 0,4 g (`PETIT`), un point perdu ; au-delà de 1 g (`GROS`), trois.
- `was_gesture('freefall')` signale une chute libre : tous les points sont perdus.
- Après un choc, une pause de 400 ms évite de le compter plusieurs fois. La vibration dure d'autant plus longtemps que la perte est grande.
- `montrer()` allume en vert une LED par point restant.
- `was_gesture('shake')` attend la secousse qui relance le jeu. Juste avant, un autre appel oublie une secousse faite pendant la partie.

## Pour aller plus loin

- Mettre `PETIT` à 0.2 pour un jeu plus difficile.
- Mettre `DUREE_S` à 60 et tracer un parcours avec des obstacles à contourner.
