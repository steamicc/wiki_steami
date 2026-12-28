---
title: 'Simon avec des modules Jacdac'
sidebar_label: Simon
sidebar_position: 7
description: "Démo Jacdac sur la carte STeaMi en MicroPython : le jeu de mémoire Simon sur l'anneau de LED, joué avec le bouton rotatif."
---

<!-- cspell:ignore Jacdac jacdac simon -->

# Simon avec des modules Jacdac

![Un personnage saute sur une dalle verte qui s'allume ; un autre se souvient d'une suite : rouge, vert, bleu](/img/software/jacdac/demo-simon-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Le jeu de mémoire Simon sur l'anneau de LED, coupé en quatre quarts : rouge, vert, bleu et jaune, chacun avec sa note. La carte joue une suite de couleurs, puis le joueur la rejoue : tourner le bouton rotatif allume le quart choisi, un appui sur la molette le valide. Chaque manche réussie ajoute une couleur à la suite. L'écran affiche la manche et à qui c'est le tour. Une erreur termine la partie ; un appui en relance une.

<video src="/img/software/jacdac/simon.webm" poster="/img/software/jacdac/simon.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : l'anneau montre une suite de couleurs, le bouton rotatif la rejoue, et la suite s'allonge jusqu'à une erreur"></video>

## Matériel

- [bouton rotatif](../boutons.md) (Rotary Button) ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, le bouton rotatif et l'anneau de LED sont sur un même câble. Quatre moments du jeu : l'anneau montre une suite de couleurs, tourner le bouton choisit un quart, appuyer valide la couleur, et une erreur allume tout l'anneau en rouge. Une suite juste revient au début avec une couleur de plus](/img/diagrams/jacdac-simon.svg)](pathname:///img/diagrams/jacdac-simon.svg)

1. Brancher les deux modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser l'anneau bien en vue et le bouton rotatif sous la main du joueur.
3. Lancer le programme. Si l'écran affiche « Brancher : » et le nom d'un module, vérifier son câble.

## Jouer

1. L'écran affiche « Regarde ». Une couleur brille sur l'anneau et sa note joue : la retenir.
2. L'écran affiche « À toi ». Tourner le bouton rotatif pour faire briller cette couleur. Un quart de tour, soit 5 crans, passe à la couleur suivante.
3. Appuyer sur le bouton rotatif pour valider : la note de la couleur joue.
4. La carte rejoue la suite avec une couleur de plus. La refaire dans l'ordre, un appui par couleur. Si la même couleur revient deux fois de suite, appuyer deux fois.
5. À la première erreur, tout l'anneau devient rouge et un son grave retentit. L'écran affiche « Perdu ! Appuyer » et le nombre de manches réussies. Appuyer sur le bouton rotatif pour rejouer.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-simon/main.py

```

**Dossier** : <LienSample id="communication/jacdac-simon" />.

## Comment ça marche

- Les 8 LED forment quatre quarts de deux LED : `i * 4 // 8` donne le quart de la LED `i`. Le quart choisi brille, les autres restent à peine allumés (leur couleur divisée par 12), pour garder les repères.
- La suite est une liste qui grandit d'un nombre au hasard, de 0 à 3, à chaque manche.
- `choix_du_joueur()` suit la molette jusqu'à un appui : `int(crans) // 5 % 4` transforme les crans en quart, quel que soit le nombre de tours.
- L'appel à `was_pressed()` après la démonstration oublie un appui fait pendant que la carte jouait.

:::tip[Sans Jacdac, il faudrait…]

Quatre boutons et quatre lampes de couleur, avec huit fils et huit broches, ou un codeur rotatif dont il faut suivre les impulsions. Le bouton rotatif Jacdac donne à lui seul la position et l'appui, et l'anneau fait les quatre lampes.

:::

## Pour aller plus loin

- Accélérer la démonstration à chaque manche.
- Afficher le record de la séance sur l'écran.
