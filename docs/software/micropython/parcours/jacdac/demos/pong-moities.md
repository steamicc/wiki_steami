---
title: Pong, chacun sa moitié
sidebar_position: 12
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un Pong à deux joueurs où chacun défend, avec un curseur, la moitié du bord de l'écran rond."
---

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong, chacun sa moitié

![Une arène ronde partagée en deux couleurs ; chaque personnage défend son côté avec un bouclier](/img/software/jacdac/demo-pong-moities-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un Pong où les buts sont le bord de l'écran rond : le joueur vert défend la moitié gauche, le jaune la moitié droite, comme leurs scores. Chacun fait monter et descendre sa raquette, un arc, avec son curseur.

Si la balle sort de l'écran, celui dont c'est la moitié l'a manquée et l'autre marque un point. Le premier à 5 gagne, et le bouton A de la carte relance une partie.

<video src="/img/software/micropython/jacdac/pong-moities.webm" poster="/img/software/micropython/jacdac/pong-moities.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : un arc vert à gauche et un arc jaune à droite se renvoient la balle blanche ; à chaque balle qui sort, un score augmente"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un.

## Montage

[![La carte, le curseur du joueur vert et celui du joueur jaune sont sur un même câble. Quatre moments du jeu : chaque joueur bouge son curseur pour le choisir, les deux arcs se renvoient la balle, une balle qui sort à gauche donne un point au jaune, et le premier à 5 points gagne](/img/diagrams/jacdac-pong-moities.svg)](pathname:///img/diagrams/jacdac-pong-moities.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Donner un curseur à chaque joueur. Le vert s'installe à gauche de la carte, le jaune à droite.
3. Lancer le programme. L'écran affiche « GAUCHE », « Vert » et « Bouger son curseur » : le joueur vert bouge franchement son curseur, et le jaune ne touche pas au sien. La carte sait alors quel curseur est à qui.
4. L'écran affiche « DROITE » et « Jaune » : c'est au joueur jaune de bouger son curseur. La partie commence aussitôt.

## Jouer

1. Tenir le curseur debout et le faire glisser : la raquette monte et descend. Si elle va à l'envers, retourner le curseur.
2. La première balle part du centre, vers la gauche ou vers la droite, au hasard. La renvoyer : un bip sonne et la balle accélère.
3. Toucher la balle avec le milieu de la raquette : elle repart vers le centre. Avec un bout, elle part de côté et peut revenir dans la même moitié.
4. Si la balle sort, un son grave retentit et l'autre joueur marque un point. La balle suivante part vers celui qui a manqué.
5. À 5 points, l'écran affiche le gagnant et le score, par exemple « Vert », « 5-3 », « gagne ! ». Appuyer sur le bouton A de la carte pour rejouer : chacun garde son curseur.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-pong-moities/main.py

```

**Dossier** : <LienSample id="communication/jacdac-pong-moities" />.

## Comment ça marche

- Le tour de l'écran est coupé en 120 cases de 3 degrés. Une raquette est une suite de 17 cases, chacune un petit carré.
- La place de chaque case est calculée une seule fois, au démarrage. Pour déplacer une raquette, le programme n'efface que les cases quittées : c'est plus court que de tracer tout l'arc à chaque image.
- `atan2()` donne l'angle de la balle quand elle arrive au bord : comparé à la place de la raquette, cet angle dit si la balle la touche. La moitié se lit sur `x` : à gauche ou à droite du centre.
- L'écart entre la balle et le milieu de la raquette choisit la direction du renvoi. D'un bout de la raquette, la balle peut revenir dans la même moitié.
- Le programme efface et redessine seulement ce qui bouge, puis `show_rows(y, h)` n'envoie que ces lignes : une image complète prend 74 ms environ, dix lignes en prennent 4.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, avec des fils assez longs pour que deux joueurs les tiennent. Avec Jacdac, chaque joueur a sa manette au bout d'un câble.

:::

## Pour aller plus loin

- Placer les joueurs en haut et en bas au lieu de gauche et droite.
- Lancer une seconde balle à partir de 3 points.
