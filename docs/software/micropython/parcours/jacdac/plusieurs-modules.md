---
title: Plusieurs modules du même type
sidebar_position: 18
description: 'Deux boutons, deux curseurs ou deux anneaux Jacdac sur la carte STeaMi en MicroPython : numéro de module et choose().'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap -->

# Plusieurs modules du même type

![Deux jumeaux portent la même écharpe, l'une avec un point, l'autre avec deux ; un personnage montre celui de droite](/img/software/jacdac/jacdac-plusieurs-modules-banniere.webp)

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Avec deux modules du même type, deux boutons carrés par exemple, chaque objet doit savoir quel module est le sien. La bibliothèque propose deux façons de le dire.

## Par un numéro

`RgbRing(0)` et `RgbRing(1)` sont deux anneaux différents. Les modules d'un même type sont numérotés dans l'ordre de leurs identifiants (ceux qu'affiche `jacdac.devices()`), pas dans l'ordre du branchement : le numéro 0 n'est donc pas forcément le module le plus proche de la carte. Sans numéro, l'objet prend le module 0. Quand d'autres modules du même type sont branchés, la console affiche le message `J02` : il dit lequel l'objet utilise, et quel numéro donner pour un autre.

Un objet garde son module tant que celui-ci répond.

## En appuyant : `choose()`

`choose()` attache l'objet au module que l'élève touche. Ce programme demande d'appuyer sur le bouton de gauche, puis sur celui de droite, puis écrit `gauche` ou `droite` à chaque appui :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-deux-boutons/main.py

```

**Dossier** : <LienSample id="communication/jacdac-deux-boutons" />.

`KeycapButton.choose(texte)` affiche le texte dans la console, puis attend un appui sur un bouton carré qu'aucun autre objet ne tient. Le second `choose()` ignore donc le bouton déjà choisi. `choose()` existe pour les boutons (un appui, ou un cran tourné pour le bouton rotatif) et pour le curseur (un mouvement).

`choose()` attend aussi longtemps qu'il faut. Tant qu'aucun module libre de son type n'est branché, il le rappelle toutes les 5 secondes avec le message `J04`. Avec `choose(texte, timeout_ms=10000)`, il abandonne après 10 secondes, et l'objet se comporte alors comme un [module absent](./index.md#module-absent).

## Essayer

[![La carte et deux boutons carrés sont sur un même câble. Un : la carte demande le bouton de gauche, le bouton touché prend ce nom. Deux : elle demande celui de droite, l'autre bouton prend ce nom. Trois : chaque appui affiche le nom du bouton touché](/img/diagrams/module-plusieurs-modules.svg)](pathname:///img/diagrams/module-plusieurs-modules.svg)

1. Brancher les deux boutons carrés sur le connecteur Jacdac de la carte et les poser côte à côte. Ouvrir la console, puis lancer le programme. Un message demande d'appuyer sur le bouton de gauche.
2. Appuyer sur le bouton posé à gauche. La carte sait maintenant lequel c'est, et un second message demande le bouton de droite.
3. Appuyer sur le bouton posé à droite. Les deux boutons ont leur nom.
4. Appuyer sur l'un, puis sur l'autre, dans l'ordre de son choix : chaque appui affiche le nom du bouton touché.
5. Relancer le programme et répondre à l'envers : toucher d'abord le bouton posé à droite. Les noms sont échangés, sans changer un seul câble. C'est l'ordre des appuis qui décide.

## Méthodes

| Méthode                                 | Rôle                                                                |
| --------------------------------------- | ------------------------------------------------------------------- |
| `Classe(number)`                        | le module numéro `number` de ce type, dans l'ordre des identifiants |
| `Classe.choose(texte, timeout_ms=None)` | l'objet du module que l'élève touche (boutons, curseur)             |
