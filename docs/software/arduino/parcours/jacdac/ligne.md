---
title: 'Le capteur de ligne Jacdac'
sidebar_label: 'Capteur de ligne'
sidebar_position: 16
description: 'Le module Jacdac Line Sensor sur la carte STeaMi en Arduino : repérer une ligne noire sur un fond clair.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac -->

# Le capteur de ligne Jacdac

Le module Line Sensor du Climate Action Kit de Forward Education distingue une surface claire d'une surface sombre, en trois points alignés sur un bord. À chaque point, il éclaire la surface et mesure la lumière qui revient : une feuille blanche en renvoie beaucoup, un trait noir très peu. Un petit robot suit ainsi une ligne tracée au sol. La face qui porte la bille et les trois capteurs se tourne vers la surface.

<PhotosJacdac modules={['line-sensor']} />

## Le programme

Ce croquis affiche cinq fois par seconde un `#` pour chaque point clair et un `.` pour chaque point sombre, puis les trois mesures. Tracer une ligne noire épaisse sur une feuille blanche et faire rouler la bille du module dessus : le `.` se déplace avec la ligne.

```cpp file=.external/arduino-steami/examples/JACDAC/LineSensor/LineSensor.ino

```

<EssayerExemple id="JACDAC/LineSensor" />

## Comment ça marche

- `read()` donne la lumière revenue à chacun des trois points, en pourcentage, dans une structure `JacdacLineSpots` : `spot1`, `spot2` et `spot3`. Quand la ligne noire passe sous le deuxième, `spot2` est bien plus petit que les deux autres.
- `isBright(point)` dit si la surface sous ce point (1, 2 ou 3) est claire : elle renvoie au moins la moitié de la lumière.

La première lecture dure près d'une seconde : la bibliothèque cherche les modules branchés, puis réveille le capteur.

Les mesures changent avec la hauteur du module et avec le papier. Si un trait noir est vu comme clair, ou l'inverse, comparer les valeurs de `read()` avec un seuil choisi après quelques mesures.

## Méthodes

| Méthode                           | Rôle                                                                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacLineSensor sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `read()`                          | les trois mesures `spot1`, `spot2`, `spot3`, en pourcentage, de sombre (0) à clair (100)                                                  |
| `isBright(point)`                 | `true` si le point 1, 2 ou 3 renvoie 50 % de la lumière ou plus ; `false` pour un autre numéro                                            |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN`, `isBright()` vaut `false` et le croquis continue (voir [Module absent](./index.md#module-absent)).
