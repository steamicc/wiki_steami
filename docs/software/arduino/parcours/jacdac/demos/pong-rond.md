---
title: Pong circulaire
sidebar_position: 4
description: "Démo Jacdac sur la carte STeaMi en Arduino : un Pong à deux joueurs dont les raquettes sont des arcs qui tournent au bord de l'écran rond."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong circulaire

Un Pong pour deux où les raquettes, un arc vert et un arc jaune, tournent tout autour de l'écran rond. Chacun renvoie la balle à son tour : elle a la couleur de celui qui doit la renvoyer. Si elle sort de l'écran, l'autre joueur marque un point, et le premier à 5 gagne.

Les deux arcs arrêtent la balle. Celui qui vient de jouer a donc intérêt à s'écarter : s'il la renvoie encore, elle garde sa couleur et sauve son adversaire mal placé. Un appui sur un bouton rotatif relance une partie.

<video src="/img/software/micropython/jacdac/pong-rond.webm" poster="/img/software/micropython/jacdac/pong-rond.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : un arc vert et un arc jaune tournent autour de l'écran et se renvoient la balle, qui prend la couleur de celui qui doit la renvoyer"></video>

## Matériel

- deux [boutons rotatifs](../boutons.md) (Rotary Button) : ils tournent sans fin, comme les arcs, mais le kit A n'en contient qu'un ;
- ou un bouton rotatif et un [curseur](../curseur.md) (Slider), que prend alors le joueur jaune : d'un bout à l'autre, il fait faire un tour complet à son arc.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-pong-rond/jacdac-pong-rond.ino

```

<EssayerExemple id="communication/jacdac-pong-rond" source="sample" />

## Comment ça marche

- Au démarrage, l'écran demande à chaque joueur de tourner son bouton : `rotatifVert.choose(texte)` attache l'objet à ce bouton-là (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- Le tour de l'écran est coupé en 120 cases de 3 degrés, et un cran du bouton fait avancer l'arc de 4 cases. Le reste de la division par 120 (`% CASES`, dans `tour()`) ramène la case 120 à la case 0 : l'arc tourne sans fin.
- Les deux arcs sont sur deux anneaux voisins, le vert dehors : ils se croisent sans se cacher.
- La place de chaque case est calculée une seule fois, au démarrage. Pour tourner, le croquis n'efface que les cases quittées : redessiner tout l'arc à chaque image serait trop long pour un jeu.
- Le croquis efface et redessine seulement ce qui bouge, puis `showRows(y, h)` n'envoie que ces lignes : c'est bien plus court qu'une image complète.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux encodeurs rotatifs, avec trois broches chacun, et compter leurs crans par interruption. Le module Jacdac compte ses crans lui-même : `position()` les donne.

:::

## Pour aller plus loin

- Raccourcir l'arc de celui qui mène.
- Jouer à trois, avec un troisième arc et une troisième couleur.
