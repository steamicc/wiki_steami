---
title: Boîte à rythmes
sidebar_position: 15
description: "Démo Jacdac sur la carte STeaMi en Arduino : composer un rythme de huit pas sur l'anneau de LED, avec le bouton rotatif, le bouton carré et le curseur pour le tempo."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap duree -->

# Boîte à rythmes

Les 8 LED de l'anneau sont les 8 pas d'un rythme qui tourne en boucle : la LED blanche avance de deux pas à chaque battement, et le buzzer frappe sur les pas allumés en bleu. Le bouton rotatif choisit un pas, en orange, et le bouton carré l'allume ou l'éteint. Le curseur règle le tempo, de 60 à 240 battements par minute. L'écran montre la grille des 8 pas et le tempo.

<video src="/img/software/jacdac/boite-rythmes.webm" poster="/img/software/jacdac/boite-rythmes.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : une LED blanche parcourt les huit pas ; le bouton rotatif choisit un pas, le bouton carré l'allume et le curseur change le tempo"></video>

## Matériel

- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton rotatif et bouton carré](../boutons.md) (Rotary Button, Keycap Button) ;
- [curseur](../curseur.md) (Slider).

Sans curseur, le tempo reste à 120 battements par minute.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-boite-rythmes/jacdac-boite-rythmes.ino

```

<EssayerExemple id="communication/jacdac-boite-rythmes" source="sample" />

## Comment ça marche

- `pas` est un tableau de 8 booléens : `true` pour un pas qui frappe. Le bouton carré inverse le pas choisi.
- Deux pas font un battement : à 120 battements par minute, un pas dure `60000 / 120 / 2` = 250 ms.
- `millis() - debutPas >= dureePas` déclenche le pas suivant à l'heure prévue, pendant que la boucle continue de lire les modules toutes les 5 ms. L'heure d'un pas se calcule à partir de l'heure prévue du précédent : un petit retard ne ralentit pas le rythme.
- Le premier pas de chaque groupe de quatre frappe grave (150 Hz), les autres plus aigu (400 Hz) : le rythme a des temps forts.

:::tip[Sans Jacdac, il faudrait…]

Câbler un codeur rotatif, un bouton, un potentiomètre et un ruban de LED, soit une dizaine de fils sur autant de broches, et suivre le codeur pendant que le rythme joue. Ici, quatre modules sur un même câble, que le croquis lit entre deux pas.

:::

## Pour aller plus loin

- Passer à 16 pas, deux tours d'anneau, avec une grille de deux lignes sur l'écran.
- Ajouter un second son : chaque pas a trois états, silence, grave ou aigu.
