---
title: 'Tir à la corde'
sidebar_label: 'Tir à la corde'
sidebar_position: 32
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : deux joueurs tirent sur une corde de lumière en appuyant sur des boutons.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall Keycap -->

# Tir à la corde

![Deux personnages tirent sur une corde, rouge d'un côté et bleue de l'autre, avec un nœud blanc au milieu](/img/software/jacdac/demo-tir-corde-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Deux joueurs tirent sur une corde de lumière. Le joueur rouge tape sur le bouton carré, le joueur bleu appuie sur le bouton rotatif. La bande est rouge d'un côté et bleue de l'autre, avec un nœud blanc entre les deux, que chaque appui pousse d'une LED vers l'adversaire. Le premier qui remplit toute la bande de sa couleur gagne.

<video src="/img/software/jacdac/tir-corde.webm" poster="/img/software/jacdac/tir-corde.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules simulés : après le décompte, les appuis des deux joueurs déplacent le nœud blanc, puis la bande prend la couleur du vainqueur"></video>

## Matériel

- [bouton carré et bouton rotatif](../boutons.md) (Keycap Button et Rotary Button) ;
- [module RGB Strip](../bande.md) et une bande de LED ;
- [module Power](../power.md) avec son chargeur.

## Montage

:::warning Module Power obligatoire

Le connecteur de la carte ne fournit pas assez de courant pour une bande de LED. Brancher le module Power sur la chaîne Jacdac, et son chargeur sur une prise, avant de lancer le programme (voir [Alimentation](../index.md#alimentation)). Si le module Power manque, le message `J05` s'affiche dans la console.

:::

[![La carte, le bouton carré, le bouton rotatif, le module RGB Strip et le module Power sont sur un même câble. Au départ, la bande est moitié rouge, moitié bleue, avec le nœud blanc au milieu. Cinq appuis de plus pour le rouge poussent le nœud de cinq LED vers le bleu. Quand toute la bande est rouge, le joueur rouge a gagné](/img/diagrams/jacdac-tir-corde.svg)](pathname:///img/diagrams/jacdac-tir-corde.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Brancher la bande de LED sur le module RGB Strip, et le chargeur sur le module Power.
3. Compter les LED de la bande. S'il n'y en a pas 30, écrire leur nombre dans `LONGUEUR`, au début du programme (32 au plus).
4. Poser la bande entre les joueurs. Le joueur rouge, avec le bouton carré, se place au début de la bande, du côté du module. Le joueur bleu, avec le bouton rotatif, se place à l'autre bout.

## Jouer

1. Attendre la fin du compte à rebours : 3, 2, 1. Les appuis faits avant le départ ne comptent pas.
2. Quand l'écran affiche « TIREZ ! », taper le plus vite possible.
3. Regarder le nœud blanc : il avance vers l'adversaire du joueur le plus rapide.
4. Quand toute la bande a la même couleur, la partie est finie. L'écran affiche « ROUGE » ou « BLEU », et une mélodie joue.
5. Appuyer sur l'un des deux boutons pour rejouer.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-tir-corde/main.py

```

**Dossier** : <LienSample id="communication/jacdac-tir-corde" />.

## Comment ça marche

- `jouer()` place le nœud au milieu, puis affiche 3, 2, 1 avec un bip à chaque chiffre.
- `get_presses()` donne le nombre d'appuis depuis son appel précédent. Un premier appel pour chaque bouton, avant « TIREZ ! », écarte les appuis faits pendant le décompte.
- Toutes les 20 ms, le nœud avance du nombre d'appuis rouges moins le nombre d'appuis bleus. `tracer()` ne redessine la bande que s'il a bougé.
- La partie finit quand un joueur a pris `LONGUEUR - depart` LED d'avance, soit 15 avec 30 LED. La distance est la même des deux côtés, que `LONGUEUR` soit paire ou impaire.
- Après la victoire, quatre notes puis une seconde de pause laissent le temps d'arrêter de taper. Le bloc `finally` éteint la bande quand le programme s'arrête.

## Pour aller plus loin

- Pour des parties plus courtes, ajouter `2 * avance` au nœud : chaque appui vaut alors deux LED.
- Aider un joueur débutant en comptant ses appuis double, avant de retrancher ceux de l'adversaire.
