---
title: Pong
sidebar_position: 1
description: "Démo Jacdac sur la carte STeaMi en Arduino : un Pong à un joueur sur l'écran rond, avec le curseur comme manette et les vies sur l'anneau de LED."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong

Un Pong à un joueur sur l'écran de la carte, avec le curseur comme manette : il déplace la raquette en bas du terrain. La balle rebondit sur le bord rond ; chaque renvoi rapporte un point et accélère la balle. Au milieu de la raquette, elle repart droit ; près d'un bout, elle part de côté. Une balle manquée coûte une vie : les vies restantes sont les LED rouges de l'anneau. Après la troisième, un appui sur le bouton carré relance une partie.

<video src="/img/software/micropython/jacdac/pong.webm" poster="/img/software/micropython/jacdac/pong.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : la raquette jaune, en bas, renvoie la balle blanche ; le score monte, puis une balle manquée sort de l'écran"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-pong/jacdac-pong.ino

```

<EssayerExemple id="communication/jacdac-pong" source="sample" />

## Comment ça marche

- Le terrain est tout le disque de l'écran. La position du curseur, de 0 à 100 %, place la raquette entre les deux bords, à sa hauteur.
- Sur le bord rond, la vitesse se retourne le long du rayon qui passe par la balle. Sur la raquette, la distance au milieu donne l'angle du départ, et la vitesse est multipliée par 1,08.
- La balle avance de sa vitesse multipliée par le temps écoulé : elle va aussi vite quand le dessin prend plus de temps.
- `tone(SPEAKER, 880, 30)` lance le son et rend la main : la balle ne s'arrête pas pendant la note.
- Le croquis efface et redessine seulement ce qui bouge, puis `showRows(y, h)` n'envoie que ces lignes : c'est bien plus court qu'une image complète.

:::tip[Sans Jacdac, il faudrait…]

Câbler un potentiomètre sur une entrée analogique et un ruban de LED pour les vies. Le curseur Jacdac devient une manette, tenue dans la main au bout de son câble.

:::

## Pour aller plus loin

- Rétrécir la raquette à chaque dizaine de points.
- Jouer à deux : [Pong à deux](./pong-duel.md), [Pong, chacun sa moitié](./pong-moities.md) ou [Pong circulaire](./pong-rond.md).
