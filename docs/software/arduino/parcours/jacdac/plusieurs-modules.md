---
title: 'Plusieurs modules du même type'
sidebar_label: 'Plusieurs modules du même type'
sidebar_position: 16
description: 'Deux boutons, deux curseurs ou deux anneaux Jacdac sur la carte STeaMi en Arduino : numéro de module et choose().'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap Keycaps SteamiJacdac -->

# Plusieurs modules du même type

Avec deux modules du même type, deux boutons carrés par exemple, chaque objet doit savoir quel module est le sien. La bibliothèque propose deux façons de le dire.

## Par un numéro

`JacdacRgbRing ring0(0);` et `JacdacRgbRing ring1(1);` sont deux anneaux différents. Les modules d'un même type sont numérotés dans l'ordre de leurs identifiants (ceux qu'affiche `Jacdac.printDevices(Serial)`), pas dans l'ordre du branchement : le numéro 0 n'est donc pas forcément le module le plus proche de la carte. Sans numéro, l'objet prend le module 0. Quand d'autres modules du même type sont branchés, le moniteur série affiche le message `J02` : il dit lequel l'objet utilise.

Un objet garde son module tant que celui-ci répond.

## En appuyant : `choose()`

`choose()` attache l'objet au module que l'élève touche. Ce croquis demande d'appuyer sur le bouton de gauche, puis sur celui de droite, puis écrit `left` ou `right` à chaque appui :

```cpp file=.external/arduino-steami/examples/JACDAC/TwoButtons/TwoButtons.ino

```

<EssayerExemple id="JACDAC/TwoButtons" />

`left.choose(texte)` affiche le texte dans le moniteur série, puis attend un appui sur un bouton carré qu'aucun autre objet ne tient. Le second `choose()` ignore donc le bouton déjà choisi. `choose()` existe pour les boutons (un appui, ou un tour pour le bouton rotatif) et pour le curseur (un mouvement).

`choose()` attend aussi longtemps qu'il faut. Tant qu'aucun module libre de son type n'est branché, il le rappelle toutes les 5 secondes avec le message `J04`. Avec `choose(texte, 10000)`, il abandonne après 10 secondes et renvoie `false` ; l'objet se comporte alors comme un [module absent](./index.md#module-absent).

## Méthodes

| Méthode                      | Rôle                                                                                                                 |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `Classe objet(number);`      | le module numéro `number` de ce type, dans l'ordre des identifiants                                                  |
| `objet.choose(texte, délai)` | attache l'objet au module que l'élève touche (boutons, curseur) ; `false` si le délai, en millisecondes, est dépassé |
