---
title: Pong circulaire
sidebar_position: 13
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un Pong à deux joueurs dont les raquettes sont des arcs qui tournent au bord de l'écran rond."
---

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong circulaire

![Deux personnages tournent au bord d'une arène ronde, une raquette courbe à la main ; une balle la traverse](/img/software/jacdac/demo-pong-rond-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un Pong pour deux où les raquettes, un arc vert et un arc jaune, tournent tout autour de l'écran rond. Chacun renvoie la balle à son tour : elle a la couleur de celui qui doit la renvoyer. Si elle sort de l'écran, l'autre joueur marque un point, et le premier à 5 gagne.

Les deux arcs arrêtent la balle. Celui qui vient de jouer a donc intérêt à s'écarter : s'il la renvoie encore, elle garde sa couleur et sauve son adversaire mal placé. Un appui sur un bouton rotatif relance une partie.

<video src="/img/software/micropython/jacdac/pong-rond.webm" poster="/img/software/micropython/jacdac/pong-rond.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : un arc vert et un arc jaune tournent autour de l'écran et se renvoient la balle, qui prend la couleur de celui qui doit la renvoyer"></video>

## Matériel

- deux [boutons rotatifs](../boutons.md) (Rotary Button) : ils tournent sans fin, comme les arcs, mais le kit A n'en contient qu'un ;
- ou un bouton rotatif et un [curseur](../curseur.md) (Slider), que prend alors le joueur jaune : d'un bout à l'autre, il fait faire un tour complet à son arc.

## Montage

[![La carte, le bouton rotatif du joueur vert et celui du joueur jaune sont sur un même câble ; un curseur peut remplacer le bouton jaune. Quatre moments du jeu : chaque joueur tourne son bouton pour le choisir, l'arc vert renvoie la balle verte qui devient jaune, la balle jaune sort et donne un point au vert, et le premier à 5 points gagne](/img/diagrams/jacdac-pong-rond.svg)](pathname:///img/diagrams/jacdac-pong-rond.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre, avant de lancer le programme.
2. Donner un module à chaque joueur. Avec un seul bouton rotatif, il est pour le joueur vert.
3. Lancer le programme. L'écran affiche « Vert » et « Tourner son bouton » : le joueur vert tourne son bouton, et le jaune ne touche pas au sien. La carte sait alors quel bouton est à qui.
4. L'écran affiche « Jaune » : c'est au joueur jaune de tourner son bouton. La partie commence aussitôt.

Avec un seul bouton rotatif, la quatrième étape n'a pas lieu : la partie commence dès que le joueur vert a tourné le sien.

## Jouer

1. Tourner le bouton rotatif : l'arc tourne dans le même sens, tout autour de l'écran.
2. La première balle est verte : le joueur vert place son arc devant elle. Un bip sonne, la balle accélère et devient jaune.
3. C'est au tour du joueur jaune. Le vert s'écarte, pour ne pas arrêter la balle à sa place.
4. Si la balle sort, un son grave retentit. L'autre joueur marque un point, et celui qui a manqué doit renvoyer la balle suivante.
5. À 5 points, l'écran affiche le gagnant et le score, par exemple « Vert », « 5-3 », « gagne ! ». Appuyer sur un bouton rotatif pour rejouer : chacun garde son module.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-pong-rond/main.py

```

**Dossier** : <LienSample id="communication/jacdac-pong-rond" />.

## Comment ça marche

- Au démarrage, l'écran demande à chaque joueur de tourner son bouton : `RotaryButton.choose(texte)` rend l'objet attaché à ce bouton-là (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- Le tour de l'écran est coupé en 120 cases de 3 degrés, et un cran du bouton fait avancer l'arc de 4 cases. Le reste de la division par 120 (`% CASES`) ramène la case 120 à la case 0 : l'arc tourne sans fin.
- Les deux arcs sont sur deux anneaux voisins, le vert dehors : ils se croisent sans se cacher.
- La place de chaque case est calculée une seule fois, au démarrage. Pour tourner, le programme n'efface que les cases quittées : c'est plus court que de tracer tout l'arc à chaque image.
- Le programme efface et redessine seulement ce qui bouge, puis `show_rows(y, h)` n'envoie que ces lignes : une image complète prend 74 ms environ, dix lignes en prennent 4.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux encodeurs rotatifs, avec trois broches chacun, et compter leurs crans par interruption. Le module Jacdac compte ses crans lui-même : `position()` les donne.

:::

## Pour aller plus loin

- Raccourcir l'arc de celui qui mène.
- Jouer à trois, avec un troisième arc et une troisième couleur.
