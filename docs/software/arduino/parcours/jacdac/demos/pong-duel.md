---
title: Pong à deux
sidebar_position: 11
description: "Démo Jacdac sur la carte STeaMi en Arduino : un Pong à deux joueurs sur l'écran rond, une raquette en haut, une en bas, et un curseur chacun."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong à deux

![Deux personnages jouent au ping-pong ; la balle passe au-dessus du filet](/img/software/jacdac/demo-pong-duel-banniere.webp)

Un Pong pour deux : la raquette verte est en haut, la jaune en bas, et chaque joueur a son curseur. La balle rebondit sur le bord rond et accélère à chaque renvoi. Au milieu de la raquette, elle repart droit ; près d'un bout, elle part de côté. Une balle manquée donne un point à l'autre joueur, et le premier à 5 gagne. Le bouton A de la carte relance une partie.

<video src="/img/software/arduino/jacdac/pong-duel.webm" poster="/img/software/arduino/jacdac/pong-duel.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : la raquette verte, en haut, et la jaune, en bas, se renvoient la balle blanche ; à chaque balle manquée, un score augmente"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- ou un curseur et un [bouton rotatif](../boutons.md) (Rotary Button), que prend alors le joueur vert.

## Montage

[![La carte, le curseur du joueur jaune et celui du joueur vert sont sur un même câble ; un bouton rotatif peut remplacer le curseur vert. Quatre moments du jeu : chaque joueur bouge son curseur pour le choisir, les raquettes se renvoient la balle, une balle manquée donne un point à l'autre, et le premier à 5 points gagne](/img/diagrams/jacdac-pong-duel.svg)](pathname:///img/diagrams/jacdac-pong-duel.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre, avant de lancer le croquis.
2. Donner un module à chaque joueur. Le jaune joue en bas de l'écran, le vert en haut.
3. Lancer le croquis. L'écran affiche « Jaune » et « Bouger son curseur » : le joueur jaune bouge franchement son curseur, et le vert ne touche pas au sien. La carte sait alors quel curseur est à qui.
4. L'écran affiche « Vert » : c'est au joueur vert de bouger son curseur. La partie commence aussitôt.

Avec un seul curseur, la quatrième étape n'a pas lieu : la partie commence dès que le joueur jaune a bougé le sien.

## Jouer

1. La première balle part du centre vers le joueur jaune. Faire glisser le curseur pour placer la raquette. Si elle part du mauvais côté, retourner le curseur. Avec le bouton rotatif, tourner dans le sens des aiguilles d'une montre emmène la raquette vers la droite.
2. Renvoyer la balle : un bip sonne et la balle accélère. Un bout de la raquette l'envoie de côté.
3. Si un joueur manque la balle, un son grave retentit et l'autre marque un point. La balle suivante part vers celui qui a manqué.
4. À 5 points, l'écran affiche le gagnant et le score, par exemple « Jaune », « 5-3 », « gagne ! ». Appuyer sur le bouton A de la carte pour rejouer : chacun garde son module.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-pong-duel/jacdac-pong-duel.ino

```

<EssayerExemple id="communication/jacdac-pong-duel" source="sample" />

## Comment ça marche

- Au démarrage, l'écran demande à chaque joueur de bouger son curseur : `curseurJaune.choose(texte)` attache l'objet à ce curseur-là (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- Les raquettes, les couleurs et les scores sont rangés dans des tableaux, avec `JAUNE` et `VERT` comme numéros : la même boucle sert aux deux joueurs.
- Sur le bord rond, la vitesse se retourne le long du rayon qui passe par la balle.
- La balle avance de sa vitesse multipliée par le temps écoulé : elle va aussi vite quand le dessin prend plus de temps.
- Le croquis efface et redessine seulement ce qui bouge, puis `showRows(y, h)` n'envoie que ces lignes : c'est bien plus court qu'une image complète.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, avec des fils assez longs pour que deux joueurs les tiennent. Avec Jacdac, chaque joueur a sa manette au bout d'un câble, et le croquis demande laquelle est à qui.

:::

## Pour aller plus loin

- Rétrécir la raquette du joueur qui mène.
- Allumer l'[anneau](../anneau.md) dans la couleur de celui qui marque.
