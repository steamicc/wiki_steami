---
title: 1, 2, 3, soleil
sidebar_position: 8
description: 'Démo Jacdac sur la carte STeaMi en Arduino : le jeu de la cour de récréation, avancer en tournant la molette au vert et ne plus bouger au rouge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac duree -->

# 1, 2, 3, soleil

![Un personnage se retourne contre son mur ; derrière lui, deux autres s'immobilisent, une jambe en l'air](/img/software/jacdac/demo-un-deux-trois-soleil-banniere.webp)

Le jeu de la cour de récréation, avec une molette. Quand l'anneau de LED est vert, tourner le bouton rotatif fait avancer : chaque cran compte, dans un sens comme dans l'autre, et la jauge de l'écran se remplit. L'anneau passe à l'orange, puis au rouge : il faut alors lâcher la molette. Un seul cran au rouge renvoie au départ. Arriver au bout de la jauge, 60 crans soit trois tours, fait gagner. Les durées du vert et du rouge changent à chaque fois. Un appui sur la molette relance une partie.

<video src="/img/software/jacdac/un-deux-trois-soleil.webm" poster="/img/software/jacdac/un-deux-trois-soleil.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : la jauge avance quand l'anneau est vert, retombe à zéro après un cran tourné au rouge, puis arrive au bout"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, le bouton rotatif et l'anneau de LED sont sur un même câble. Anneau vert : tourner. Anneau orange : lâcher. Anneau rouge : ne plus toucher. Le vert revient ensuite ; un cran tourné au rouge vide la jauge. Au bout de 60 crans, l'écran affiche Gagné](/img/diagrams/jacdac-un-deux-trois-soleil.svg)](pathname:///img/diagrams/jacdac-un-deux-trois-soleil.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser l'anneau à côté de l'écran, pour voir les deux d'un coup d'œil.
3. Prendre le bouton rotatif en main avant de lancer le croquis : le premier feu vert s'allume aussitôt. Si l'écran affiche « Brancher : » et le nom d'un module, vérifier son câble.

## Jouer

1. **Anneau vert** : tourner le bouton rotatif, dans un sens ou dans l'autre. La jauge de l'écran se remplit.
2. **Anneau orange** : lâcher tout de suite la molette. Le rouge arrive 0,6 seconde plus tard. Surveiller l'anneau, car l'écran affiche encore « VERT ».
3. **Anneau rouge** : ne plus toucher à la molette. Si elle tourne d'un seul cran, un son grave retentit, l'écran affiche « BOUGÉ ! » et la jauge se vide.
4. Attendre le retour du vert, puis tourner de nouveau. Sans faute au rouge, la jauge repart d'où elle était.
5. Au bout de 60 crans, l'écran affiche un visage content et « GAGNÉ ! », et une mélodie joue. Appuyer sur le bouton rotatif pour rejouer.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-un-deux-trois-soleil/jacdac-un-deux-trois-soleil.ino

```

<EssayerExemple id="communication/jacdac-un-deux-trois-soleil" source="sample" />

## Comment ça marche

- `cransTournes()` compare la position de la molette à celle du tour précédent : `abs()` compte les crans dans les deux sens.
- Le vert dure de 1,5 à 4 s et le rouge de 1,5 à 3,5 s, tirés au hasard. `millis() - debut < duree` dit si le temps n'est pas écoulé, et reste juste quand le compteur de millisecondes repart à zéro.
- L'orange dure 600 ms : le temps de lâcher la molette. La position est relue juste avant le rouge, pour qu'un cran tourné à l'orange ne compte pas.
- La jauge de l'écran, `gauge()`, suit le bord rond de l'écran.

:::tip[Sans Jacdac, il faudrait…]

Câbler un codeur rotatif et compter ses impulsions sans en manquer, même pendant que le croquis fait autre chose, pour savoir si un seul cran a bougé au rouge. Le module compte les crans de son côté ; le croquis lit la position quand il en a besoin.

:::

## Pour aller plus loin

- Raccourcir le vert à mesure que le joueur approche du but.
- Jouer à deux, avec un second bouton rotatif attaché par `choose()` (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
