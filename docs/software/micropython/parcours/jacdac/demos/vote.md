---
title: Vote de la classe
sidebar_position: 18
description: "Démo Jacdac sur la carte STeaMi en MicroPython : un vote oui ou non avec deux boutons, l'histogramme sur l'écran et les proportions sur l'anneau de LED."
---

<!-- cspell:ignore Jacdac jacdac Keycap -->

# Vote de la classe

![Un personnage glisse un jeton vert dans une urne, un autre tient un rouge ; un troisième montre le résultat en barres](/img/software/jacdac/demo-vote-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un vote à main levée, avec des boutons. Chaque personne vote une fois : bouton carré pour oui, appui sur le bouton rotatif pour non. L'écran trace les deux colonnes et les nombres de voix ; l'anneau de LED se partage en vert pour le oui et en rouge pour le non, selon les proportions. Approcher l'aimant du capteur d'aimant remet le vote à zéro.

<video src="/img/software/jacdac/vote.webm" poster="/img/software/jacdac/vote.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : chaque appui fait monter la colonne des oui ou des non, l'anneau se partage en vert et rouge, puis l'aimant remet tout à zéro"></video>

## Matériel

- [bouton carré et bouton rotatif](../boutons.md) (Keycap Button, Rotary Button) ;
- [capteur d'aimant](../aimant.md) (Magnet Sensor) et un aimant ;
- [anneau de LED](../anneau.md) (RGB Ring).

## Montage

[![La carte, le bouton carré pour oui, le bouton rotatif pour non, le capteur d'aimant et l'anneau de LED sont sur un même câble. Avant le vote, les deux nombres sont à zéro et l'anneau est gris pâle. Après trois oui et un non, l'anneau a six LED vertes et deux rouges. L'aimant remet tout à zéro](/img/diagrams/jacdac-vote.svg)](pathname:///img/diagrams/jacdac-vote.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser les deux boutons sur une table où passent les votants, aussi loin de la carte que les câbles le permettent. Placer une étiquette « OUI » près du bouton carré et une étiquette « NON » près du bouton rotatif.
3. Garder l'aimant loin de son capteur : c'est lui qui efface le vote.

## Essayer

1. Lancer le programme. L'écran affiche « OUI 0 » et « NON 0 », et l'anneau est gris pâle.
2. Voter oui : appuyer sur le bouton carré. Un son aigu confirme le vote et la colonne verte monte.
3. Voter non : appuyer sur le bouton rotatif, sans le tourner. Un son grave confirme le vote et la colonne rouge monte.
4. Regarder l'anneau : il se partage comme les voix. Avec trois oui et un non, six LED sont vertes et deux sont rouges.
5. Approcher l'aimant de son capteur : un bip sonne et le vote repart de zéro. Éloigner l'aimant avant le vote suivant.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-vote/main.py

```

**Dossier** : <LienSample id="communication/jacdac-vote" />.

## Comment ça marche

- `get_presses()` rend le nombre d'appuis depuis la dernière lecture : deux votes rapprochés comptent tous les deux.
- La plus haute colonne occupe les deux cinquièmes de la hauteur de l'écran ; l'autre est à l'échelle.
- `round(oui * 8 / total)` donne le nombre de LED vertes ; les autres sont rouges. Avant le premier vote, l'anneau est gris pâle.
- L'aimant sert de clé : seul celui qui l'a peut remettre le vote à zéro.

:::tip[Sans Jacdac, il faudrait…]

Tirer deux longs fils jusqu'aux boutons, compter leurs appuis sans en perdre, et câbler un capteur à effet Hall et un ruban de LED. Chaque bouton Jacdac envoie ses appuis par son câble, et la bibliothèque les compte en arrière-plan.

:::

## Pour aller plus loin

- Ajouter un troisième choix, « ne sait pas », avec un second bouton carré attaché par `choose()`.
- Afficher les pourcentages au lieu des nombres de voix.
