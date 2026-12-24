---
title: 'Simon avec des modules Jacdac'
sidebar_label: Simon
sidebar_position: 7
description: "Démo Jacdac sur la carte STeaMi en Arduino : le jeu de mémoire Simon sur l'anneau de LED, joué avec le bouton rotatif."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac simon -->

# Simon avec des modules Jacdac

Le jeu de mémoire Simon sur l'anneau de LED, coupé en quatre quarts : rouge, vert, bleu et jaune, chacun avec sa note. La carte joue une suite de couleurs, puis le joueur la rejoue : tourner le bouton rotatif allume le quart choisi, un appui sur la molette le valide. Chaque manche réussie ajoute une couleur à la suite. L'écran affiche la manche et à qui c'est le tour. Une erreur termine la partie ; un appui en relance une.

<video src="/img/software/jacdac/simon.webm" poster="/img/software/jacdac/simon.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : l'anneau montre une suite de couleurs, le bouton rotatif la rejoue, et la suite s'allonge jusqu'à une erreur"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

Un quart de tour de molette, 5 crans, passe au quart suivant.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-simon/jacdac-simon.ino

```

<EssayerExemple id="communication/jacdac-simon" source="sample" />

## Comment ça marche

- Les 8 LED forment quatre quarts de deux LED : `i * 4 / NB_LED` donne le quart de la LED `i`. Le quart choisi brille, les autres restent à peine allumés (leur couleur divisée par 12), pour garder les repères.
- La suite est un tableau, `sequence`, et `manche` dit combien de couleurs il contient. Chaque manche en ajoute une au hasard, de 0 à 3.
- `choixDuJoueur()` suit la molette jusqu'à un appui : le reste de la division par 20 (`% 20`), un tour, puis la division par 5 transforment les crans en quart, quel que soit le nombre de tours.
- L'appel à `wasPressed()` après la démonstration oublie un appui fait pendant que la carte jouait.

:::tip[Sans Jacdac, il faudrait…]

Quatre boutons et quatre lampes de couleur, avec huit fils et huit broches, ou un codeur rotatif dont il faut suivre les impulsions. Le bouton rotatif Jacdac donne à lui seul la position et l'appui, et l'anneau fait les quatre lampes.

:::

## Pour aller plus loin

- Accélérer la démonstration à chaque manche.
- Afficher le record de la séance sur l'écran.
