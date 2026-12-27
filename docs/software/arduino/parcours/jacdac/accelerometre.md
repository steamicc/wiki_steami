---
title: "L'accéléromètre Jacdac"
sidebar_label: 'Accéléromètre'
sidebar_position: 6
description: 'Le module Jacdac Accelerometer sur la carte STeaMi en Arduino : lire les forces sur trois axes et reconnaître une secousse, une inclinaison ou une chute.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# L'accéléromètre Jacdac

![Un personnage secoue une grande boule à neige ; un autre garde l'équilibre sur une planche à bascule](/img/software/jacdac/jacdac-accelerometre-banniere.webp)

Le module Accelerometer du kit Jacdac B de KittenBot mesure les forces sur trois axes, en g : 1 g est l'effet de la pesanteur. Il reconnaît aussi des gestes. Au bout de son câble, il se tient dans la main ou se fixe sur un objet, loin de la carte.

<PhotosJacdac modules={['accelerometer']} />

## Le programme

Ce croquis affiche deux fois par seconde les forces sur les trois axes, et le nom de chaque geste fait avec le module.

```cpp file=.external/arduino-steami/examples/JACDAC/Accelerometer/Accelerometer.ino

```

<EssayerExemple id="JACDAC/Accelerometer" />

## Essayer

[![La carte et l'accéléromètre sont reliés par un câble. Quatre positions du module immobile : à plat, composants vers le haut, z vaut environ moins 1 ; bord gauche vers le bas, x vaut environ moins 1 ; bord bas vers le bas, y vaut environ 1 ; retourné, z vaut environ 1. Les autres axes sont proches de 0](/img/diagrams/module-accelerometre.svg)](pathname:///img/diagrams/module-accelerometre.svg)

1. Brancher l'accéléromètre sur le connecteur Jacdac de la carte. Le poser à plat, composants vers le haut, puis lancer le croquis : `z` vaut environ -1, `x` et `y` sont proches de 0.
2. Dresser le module sur son bord gauche. C'est maintenant `x` qui vaut environ -1, et le nom du geste s'affiche une fois.
3. Le dresser sur son bord bas, texte à l'endroit : `y` vaut environ 1. Puis le retourner, composants vers le bas : `z` vaut environ 1.
4. Pencher le module à moitié, entre deux positions, et ne plus bouger. La pesanteur se partage entre deux axes : aucun des deux n'atteint 1.
5. Bien tenir le module et le secouer. Les trois valeurs changent à chaque ligne et la secousse est signalée, même si elle a eu lieu entre deux lignes.

## Comment ça marche

`read()` renvoie les trois forces ensemble, dans les champs `x`, `y` et `z`. `wasGesture(geste)` dit si le geste a été fait depuis le dernier appel : une secousse faite pendant le `delay()` compte aussi.

Tenir le module avec son texte lisible. À plat, composants vers le haut, `z` vaut environ -1 g. Le bord gauche vers le bas, `x` vaut environ -1 g ; le bord bas vers le bas, `y` vaut environ 1 g. Trois zéros sont une vraie mesure : le module est en chute libre.

Le module dort quand il vient d'être branché. La bibliothèque le réveille à la première lecture, qui dure alors environ 0,2 s.

## Les gestes

| Geste                       | Mouvement               |
| --------------------------- | ----------------------- |
| `JacdacGesture::SHAKE`      | secouer le module       |
| `JacdacGesture::FREEFALL`   | le laisser tomber       |
| `JacdacGesture::TILT_LEFT`  | bord gauche vers le bas |
| `JacdacGesture::TILT_RIGHT` | bord droit vers le bas  |
| `JacdacGesture::TILT_UP`    | bord bas vers le bas    |
| `JacdacGesture::TILT_DOWN`  | bord haut vers le bas   |
| `JacdacGesture::FACE_UP`    | composants vers le haut |
| `JacdacGesture::FACE_DOWN`  | composants vers le bas  |

`JacdacGesture::FORCE_2G`, `JacdacGesture::FORCE_3G`, `JacdacGesture::FORCE_6G` et `JacdacGesture::FORCE_8G` signalent une force supérieure à cette valeur.

## Méthodes

| Méthode                              | Rôle                                                                                                                                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `JacdacAccelerometer sensor(number)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `read()`                             | les trois forces `x`, `y` et `z`, en g                                                                                                    |
| `x()`, `y()`, `z()`                  | la force sur un seul axe, en g                                                                                                            |
| `strength()`                         | la force totale, en g : environ 1 au repos                                                                                                |
| `wasGesture(geste)`                  | `true` si le geste a été fait depuis le dernier appel                                                                                     |

Comme tous les objets de module, il a aussi `isConnected()`, `identify()` et `deviceId()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `NAN` et le croquis continue (voir [Module absent](./index.md#module-absent)).

La carte a son propre accéléromètre, avec une autre classe : `SteamiAccelerometer`.

## Voir aussi

- [Niveau à bulle](./demos/niveau.md) : une bulle à l'écran suit l'inclinaison du module ;
- [Dé à secouer](./demos/de.md) : une secousse lance le dé.
