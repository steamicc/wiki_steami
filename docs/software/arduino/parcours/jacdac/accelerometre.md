---
title: "L'accéléromètre Jacdac"
sidebar_label: 'Accéléromètre'
sidebar_position: 6
description: 'Le module Jacdac Accelerometer sur la carte STeaMi en Arduino : lire les forces sur trois axes et reconnaître une secousse, une inclinaison ou une chute.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# L'accéléromètre Jacdac

Le module Accelerometer du kit Jacdac B de KittenBot mesure les forces sur trois axes, en g : 1 g est l'effet de la pesanteur. Il reconnaît aussi des gestes. Au bout de son câble, il se tient dans la main ou se fixe sur un objet, loin de la carte.

<PhotosJacdac modules={['accelerometer']} />

## Le programme

Ce croquis affiche deux fois par seconde les forces sur les trois axes, et le nom de chaque geste fait avec le module.

```cpp file=.external/arduino-steami/examples/JACDAC/Accelerometer/Accelerometer.ino

```

<EssayerExemple id="JACDAC/Accelerometer" />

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
