---
title: Pong
sidebar_position: 10
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un Pong à un joueur sur l'écran rond, avec le curseur comme manette et les vies sur l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Pong

![Un personnage sur une planche à roulettes renvoie une balle avec sa raquette ; trois cœurs flottent à côté](/img/software/jacdac/demo-pong-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un Pong à un joueur sur l'écran de la carte, avec le curseur comme manette : il déplace la raquette en bas du terrain. La balle rebondit sur le bord rond ; chaque renvoi rapporte un point et accélère la balle. Au milieu de la raquette, elle repart droit ; près d'un bout, elle part de côté. Une balle manquée coûte une vie : les vies restantes sont les LED rouges de l'anneau. Après la troisième, un appui sur le bouton carré relance une partie.

<video src="/img/software/micropython/jacdac/pong.webm" poster="/img/software/micropython/jacdac/pong.webp" autoPlay loop muted playsInline width="360" style={{borderRadius: '50%'}} aria-label="Vidéo de l'écran rond : la raquette jaune, en bas, renvoie la balle blanche ; le score monte, puis une balle manquée sort de l'écran"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

## Montage

[![La carte, le curseur, l'anneau de LED et le bouton carré sont sur un même câble. Quatre moments du jeu : la raquette renvoie la balle, un bout de la raquette l'envoie de côté, une balle manquée sort de l'écran, et une des trois LED rouges de l'anneau s'éteint](/img/diagrams/jacdac-pong.svg)](pathname:///img/diagrams/jacdac-pong.svg)

1. Brancher les trois modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser l'anneau et le bouton carré près de la carte.
3. Prendre le curseur en main, couché, avant de lancer le programme : la première balle part aussitôt.

## Jouer

1. Au départ, trois LED de l'anneau sont rouges et la balle descend vers la raquette jaune.
2. Faire glisser le curseur : la raquette le suit. Si elle part du mauvais côté, retourner le curseur.
3. Renvoyer la balle : un bip sonne, le score augmente d'un point et la balle accélère. Toucher la balle avec un bout de la raquette l'envoie de côté.
4. Manquer la balle : un son grave retentit et une LED s'éteint. Le score reste, et une nouvelle balle part, à la vitesse du début.
5. Après la troisième balle manquée, l'écran affiche « Perdu ! Score » et le nombre de points. Appuyer sur le bouton carré pour rejouer.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-pong/main.py

```

**Dossier** : <LienSample id="communication/jacdac-pong" />.

## Comment ça marche

- Le terrain est tout le disque de l'écran. La position du curseur, de 0 à 100 %, place la raquette entre les deux bords, à sa hauteur.
- Sur le bord rond, la vitesse se retourne le long du rayon qui passe par la balle. Sur la raquette, la distance au milieu donne l'angle du départ, et la vitesse est multipliée par 1,08.
- La balle avance de sa vitesse multipliée par le temps écoulé : elle va aussi vite quand le dessin prend plus de temps.
- Le programme efface et redessine seulement ce qui bouge, puis `show_rows(y, h)` n'envoie que ces lignes : une image complète prend 74 ms environ, dix lignes en prennent 4.

:::tip[Sans Jacdac, il faudrait…]

Câbler un potentiomètre sur une entrée analogique et un ruban de LED pour les vies. Le curseur Jacdac devient une manette, tenue dans la main au bout de son câble.

:::

## Pour aller plus loin

- Rétrécir la raquette à chaque dizaine de points.
- Jouer à deux : [Pong à deux](./pong-duel.md), [Pong, chacun sa moitié](./pong-moities.md) ou [Pong circulaire](./pong-rond.md).
