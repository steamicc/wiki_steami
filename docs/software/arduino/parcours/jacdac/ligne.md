---
title: 'Le capteur de ligne Jacdac'
sidebar_label: 'Capteur de ligne'
sidebar_position: 16
description: 'Le module Jacdac Line Sensor sur la carte STeaMi en Arduino : repérer une ligne noire sur un fond clair.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac -->

# Le capteur de ligne Jacdac

![Une longue ligne noire serpente ; un personnage la suit à la loupe, un autre y marche comme un funambule](/img/software/jacdac/jacdac-ligne-banniere.webp)

Le module Line Sensor du Climate Action Kit de Forward Education distingue une surface claire d'une surface sombre, en trois points alignés sur un bord. À chaque point, il éclaire la surface et mesure la lumière qui revient : une feuille blanche en renvoie beaucoup, un trait noir très peu. Un petit robot suit ainsi une ligne tracée au sol. La face qui porte la bille et les trois capteurs se tourne vers la surface.

<PhotosJacdac modules={['line-sensor']} />

## Le programme

Ce croquis affiche cinq fois par seconde un `#` pour chaque point clair et un `.` pour chaque point sombre, puis les trois mesures. Tracer une ligne noire épaisse sur une feuille blanche et faire rouler la bille du module dessus : le `.` se déplace avec la ligne.

```cpp file=.external/arduino-steami/examples/JACDAC/LineSensor/LineSensor.ino

```

<EssayerExemple id="JACDAC/LineSensor" />

## Essayer

[![La carte et le capteur de ligne sont reliés par un câble. Le capteur glisse sur une feuille blanche qui porte une ligne noire. À côté de la ligne, les trois points donnent « # ». Le point placé au-dessus de la ligne donne « . » : d'abord le point 1, puis le 2, puis le 3](/img/diagrams/module-ligne.svg)](pathname:///img/diagrams/module-ligne.svg)

1. Brancher le capteur sur le connecteur Jacdac de la carte, puis lancer le croquis. Tracer au feutre noir, sur une feuille blanche, une ligne épaisse.
2. Poser la bille du capteur sur le blanc, à côté de la ligne. Dans le moniteur série s'affichent « ### » et trois fois 100 %.
3. Faire rouler le capteur en travers de la ligne, lentement. Un « . » apparaît d'un côté, passe au milieu, puis sort de l'autre côté. Le pourcentage du même point passe à 0. Si la ligne est assez large pour couvrir deux points, deux « . » s'affichent.
4. Arrêter le capteur quand le « . » est au milieu : « #.# ». La ligne est sous le point 2, donc le capteur est centré. Vus de dessus, capteurs vers l'avant, les points 1, 2 et 3 vont de gauche à droite.
5. Soulever le capteur de quelques centimètres au-dessus du blanc. Sans surface proche, la lumière ne revient plus : trois « . » s'affichent, comme au-dessus du noir. Garder la bille posée sur la feuille.

## Comment ça marche

- `read()` donne la lumière revenue à chacun des trois points, en pourcentage, dans une structure `JacdacLineSpots` : `spot1`, `spot2` et `spot3`. Quand la ligne noire passe sous le deuxième, `spot2` vaut 0 et les deux autres 100.
- `isBright(point)` dit si la surface sous ce point (1, 2 ou 3) est claire : elle renvoie au moins la moitié de la lumière.

La première lecture dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

Le module ne répond que 0 ou 100, sans valeur entre les deux. Un 0 veut dire « noir » ou « rien devant » : le capteur ne distingue pas les deux.

## Méthodes

| Méthode                           | Rôle                                                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacLineSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `read()`                          | les trois mesures `spot1`, `spot2`, `spot3`, en pourcentage, de sombre (0) à clair (100)                                                  |
| `isBright(point)`                 | `true` si le point 1, 2 ou 3 renvoie 50 % de la lumière ou plus ; `false` pour un autre numéro                                            |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN`, `isBright()` vaut `false` et le croquis continue (voir [Module absent](./index.md#module-absent)).
