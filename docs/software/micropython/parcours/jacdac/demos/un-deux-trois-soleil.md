---
title: 1, 2, 3, soleil
sidebar_position: 8
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : le jeu de la cour de récréation, avancer en tournant la molette au vert et ne plus bouger au rouge.'
---

<!-- cspell:ignore Jacdac jacdac -->

# 1, 2, 3, soleil

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Le jeu de la cour de récréation, avec une molette. Quand l'anneau de LED est vert, tourner le bouton rotatif fait avancer : chaque cran compte, dans un sens comme dans l'autre, et la jauge de l'écran se remplit. L'anneau passe à l'orange, puis au rouge : il faut alors lâcher la molette. Un seul cran au rouge renvoie au départ. Arriver au bout de la jauge, 60 crans soit trois tours, fait gagner. Les durées du vert et du rouge changent à chaque fois. Un appui sur la molette relance une partie.

<video src="/img/software/jacdac/un-deux-trois-soleil.webm" poster="/img/software/jacdac/un-deux-trois-soleil.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : la jauge avance quand l'anneau est vert, retombe à zéro après un cran tourné au rouge, puis arrive au bout"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-un-deux-trois-soleil/main.py

```

**Dossier** : <LienSample id="communication/jacdac-un-deux-trois-soleil" />.

## Comment ça marche

- `crans_tournes()` compare la position de la molette à celle du tour précédent : `abs()` compte les crans dans les deux sens.
- Le vert dure de 1,5 à 4 s et le rouge de 1,5 à 3,5 s, tirés au hasard. `ticks_add()` calcule l'heure de fin et `ticks_diff()` dit si elle est passée, sans être gêné quand le compteur de millisecondes repart à zéro.
- L'orange dure 600 ms : le temps de lâcher la molette. La position est relue juste avant le rouge, pour qu'un cran tourné à l'orange ne compte pas.
- La jauge de l'écran, `gauge()`, suit le bord rond de l'écran.

:::tip[Sans Jacdac, il faudrait…]

Câbler un codeur rotatif et compter ses impulsions sans en manquer, même pendant que le programme fait autre chose, pour savoir si un seul cran a bougé au rouge. Le module compte les crans de son côté ; le programme lit la position quand il en a besoin.

:::

## Pour aller plus loin

- Raccourcir le vert à mesure que le joueur approche du but.
- Jouer à deux, avec un second bouton rotatif attaché par `choose()` (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
