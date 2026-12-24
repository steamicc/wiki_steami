---
title: Pong, chacun sa moitié
sidebar_position: 3
description: "Démo Jacdac sur la carte STeaMi en Arduino : un Pong à deux joueurs où chacun défend, avec un curseur, la moitié du bord de l'écran rond."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong, chacun sa moitié

Un Pong où les buts sont le bord de l'écran rond : le joueur vert défend la moitié gauche, le jaune la moitié droite, comme leurs scores. Chacun fait monter et descendre sa raquette, un arc, avec son curseur.

Si la balle sort de l'écran, celui dont c'est la moitié l'a manquée et l'autre marque un point. Le premier à 5 gagne, et le bouton A de la carte relance une partie.

<video src="/img/software/micropython/jacdac/pong-moities.webm" poster="/img/software/micropython/jacdac/pong-moities.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : un arc vert à gauche et un arc jaune à droite se renvoient la balle blanche ; à chaque balle qui sort, un score augmente"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-pong-moities/jacdac-pong-moities.ino

```

<EssayerExemple id="communication/jacdac-pong-moities" source="sample" />

## Comment ça marche

- Le tour de l'écran est coupé en 120 cases de 3 degrés. Une raquette est une suite de 17 cases, chacune un petit carré.
- La place de chaque case est calculée une seule fois, au démarrage. Pour déplacer une raquette, le croquis n'efface que les cases quittées : redessiner tout l'arc à chaque image serait trop long pour un jeu.
- `atan2f()` donne l'angle de la balle quand elle arrive au bord : il dit dans quelle moitié elle est, et si la raquette est devant.
- L'écart entre la balle et le milieu de la raquette choisit la direction du renvoi. D'un bout de la raquette, la balle peut revenir dans la même moitié.
- Le croquis efface et redessine seulement ce qui bouge, puis `showRows(y, h)` n'envoie que ces lignes : c'est bien plus court qu'une image complète.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, avec des fils assez longs pour que deux joueurs les tiennent. Avec Jacdac, chaque joueur a sa manette au bout d'un câble.

:::

## Pour aller plus loin

- Placer les joueurs en haut et en bas au lieu de gauche et droite.
- Lancer une seconde balle à partir de 3 points.
