---
title: Pong à deux
sidebar_position: 11
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un Pong à deux joueurs sur l'écran rond, une raquette en haut, une en bas, et un curseur chacun."
---

<!-- cspell:ignore Jacdac jacdac Keycap moities -->

# Pong à deux

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](../index.md#installer) d'abord.

:::

Un Pong pour deux : la raquette verte est en haut, la jaune en bas, et chaque joueur a son curseur. La balle rebondit sur le bord rond et accélère à chaque renvoi. Au milieu de la raquette, elle repart droit ; près d'un bout, elle part de côté. Une balle manquée donne un point à l'autre joueur, et le premier à 5 gagne. Le bouton A de la carte relance une partie.

<video src="/img/software/micropython/jacdac/pong-duel.webm" poster="/img/software/micropython/jacdac/pong-duel.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : la raquette verte, en haut, et la jaune, en bas, se renvoient la balle blanche ; à chaque balle manquée, un score augmente"></video>

## Matériel

- deux [curseurs](../curseur.md) (Slider) : le kit A n'en contient qu'un ;
- ou un curseur et un [bouton rotatif](../boutons.md) (Rotary Button), que prend alors le joueur vert.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-pong-duel/main.py

```

**Dossier** : <LienSample id="communication/jacdac-pong-duel" />.

## Comment ça marche

- Au démarrage, l'écran demande à chaque joueur de bouger son curseur : `Slider.choose(texte)` rend l'objet attaché à ce curseur-là (voir [Plusieurs modules du même type](../plusieurs-modules.md)).
- Les raquettes sont rangées par côté, `1` en bas et `-1` en haut : le même calcul sert aux deux joueurs.
- Sur le bord rond, la vitesse se retourne le long du rayon qui passe par la balle.
- La balle avance de sa vitesse multipliée par le temps écoulé : elle va aussi vite quand le dessin prend plus de temps.
- Le programme efface et redessine seulement ce qui bouge, puis `show_rows(y, h)` n'envoie que ces lignes : une image complète prend 74 ms environ, dix lignes en prennent 4.

:::tip[Sans Jacdac, il faudrait…]

Câbler deux potentiomètres, avec des fils assez longs pour que deux joueurs les tiennent. Avec Jacdac, chaque joueur a sa manette au bout d'un câble, et le programme demande laquelle est à qui.

:::

## Pour aller plus loin

- Rétrécir la raquette du joueur qui mène.
- Allumer l'[anneau](../anneau.md) dans la couleur de celui qui marque.
