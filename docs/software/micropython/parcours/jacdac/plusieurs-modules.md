---
title: Plusieurs modules du même type
sidebar_position: 17
description: 'Deux boutons, deux curseurs ou deux anneaux Jacdac sur la carte STeaMi en MicroPython : numéro de module et choose().'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap -->

# Plusieurs modules du même type

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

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

## Méthodes

| Méthode                                 | Rôle                                                                |
| --------------------------------------- | ------------------------------------------------------------------- |
| `Classe(number)`                        | le module numéro `number` de ce type, dans l'ordre des identifiants |
| `Classe.choose(texte, timeout_ms=None)` | l'objet du module que l'élève touche (boutons, curseur)             |
