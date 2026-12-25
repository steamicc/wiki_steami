---
title: "L'accéléromètre Jacdac"
sidebar_label: 'Accéléromètre'
sidebar_position: 6
description: 'Le module Jacdac Accelerometer sur la carte STeaMi en MicroPython : lire les forces sur trois axes et reconnaître une secousse, une inclinaison ou une chute.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot SteamiJacdac Haptic freefall -->

# L'accéléromètre Jacdac

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac`, qui n'est pas dans le firmware. Le bouton **Essayer sur la carte** l'installe la première fois, en quelques secondes. Avec mpremote ou Thonny, l'[installer](./index.md#installer) d'abord.

:::

Le module Accelerometer du kit Jacdac B de KittenBot mesure les forces sur trois axes, en g : 1 g est l'effet de la pesanteur. Il reconnaît aussi des gestes. Au bout de son câble, il se tient dans la main ou se fixe sur un objet, loin de la carte.

<PhotosJacdac modules={['accelerometer']} />

## Le programme

Ce programme affiche deux fois par seconde les forces sur les trois axes, et le nom de chaque geste fait avec le module.

```python file=.external/micropython-steami-sample/examples/communication/jacdac-accelerometre/main.py

```

**Dossier** : <LienSample id="communication/jacdac-accelerometre" />.

## Comment ça marche

`read()` renvoie les trois forces ensemble. `was_gesture(nom)` dit si le geste a été fait depuis le dernier appel : une secousse faite pendant la pause compte aussi.

Tenir le module avec son texte lisible. À plat, composants vers le haut, `z` vaut environ -1 g. Le bord gauche vers le bas, `x` vaut environ -1 g ; le bord bas vers le bas, `y` vaut environ 1 g. Trois zéros sont une vraie mesure : le module est en chute libre.

Le module dort quand il vient d'être branché. La bibliothèque le réveille à la première lecture, qui dure alors environ 0,2 s.

## Les gestes

| Geste          | Mouvement               |
| -------------- | ----------------------- |
| `"shake"`      | secouer le module       |
| `"freefall"`   | le laisser tomber       |
| `"tilt_left"`  | bord gauche vers le bas |
| `"tilt_right"` | bord droit vers le bas  |
| `"tilt_up"`    | bord bas vers le bas    |
| `"tilt_down"`  | bord haut vers le bas   |
| `"face_up"`    | composants vers le haut |
| `"face_down"`  | composants vers le bas  |

`"2g"`, `"3g"`, `"6g"` et `"8g"` signalent une force supérieure à cette valeur. Un autre nom lève `ValueError`.

## Méthodes

| Méthode                   | Rôle                                                                                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Accelerometer(number=0)` | l'objet du capteur ; `number` choisit le module quand il y en a plusieurs (voir [Plusieurs modules du même type](./plusieurs-modules.md)) |
| `read()`                  | les trois forces `x`, `y` et `z`, en g                                                                                                    |
| `x()`, `y()`, `z()`       | la force sur un seul axe, en g                                                                                                            |
| `strength()`              | la force totale, en g : environ 1 au repos                                                                                                |
| `was_gesture(nom)`        | `True` si le geste a été fait depuis le dernier appel                                                                                     |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

La carte a son propre accéléromètre : sa classe s'appelle aussi `Accelerometer`, mais dans le paquet `steami`. Dans un programme qui utilise les deux, renommer l'une : `from jacdac import Accelerometer as JacdacAccelerometer`.

## Voir aussi

- [Niveau à bulle](./demos/niveau.md) : une bulle à l'écran suit l'inclinaison du module ;
- [Dé à secouer](./demos/de.md) : une secousse lance le dé.
