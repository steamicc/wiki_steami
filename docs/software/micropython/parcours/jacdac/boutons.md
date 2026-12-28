---
title: 'Les boutons Jacdac'
sidebar_label: Boutons
sidebar_position: 3
description: 'Les modules Jacdac Keycap Button et Rotary Button sur la carte STeaMi en MicroPython : appuis, position du bouton rotatif.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot Keycap keycap -->

# Les boutons Jacdac

![Un personnage saute à pieds joints sur un gros bouton carré ; un autre tourne un gros bouton rond](/img/software/jacdac/jacdac-boutons-banniere.webp)

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le kit Jacdac A de KittenBot a deux boutons : le bouton carré (Keycap Button), qu'on enfonce, et le bouton rotatif (Rotary Button), qu'on tourne et qu'on peut aussi enfoncer.

<PhotosJacdac modules={['keycap-button', 'rotary-button']} />

## Compter les appuis

Ce programme affiche chaque seconde le nombre d'appuis sur le bouton carré pendant la seconde écoulée :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bouton/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bouton" />.

`get_presses()` renvoie le nombre d'appuis depuis son appel précédent, puis repart de zéro. Les appuis faits pendant `sleep_ms(1000)` comptent : la bibliothèque écoute le bouton en arrière-plan, sans que la boucle ait à le surveiller.

## Le bouton rotatif

Ce programme affiche la position du bouton rotatif et ses appuis, deux fois par seconde :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-bouton-rotatif/main.py

```

**Dossier** : <LienSample id="communication/jacdac-bouton-rotatif" />.

`position()` compte les crans : 20 par tour, en augmentant dans le sens des aiguilles d'une montre et en diminuant dans l'autre sens. Le bouton rotatif a aussi toutes les méthodes du bouton carré pour son appui.

## Essayer

[![La carte, le bouton carré et le bouton rotatif sont sur un même câble. Bouton carré : deux appuis dans la seconde affichent 2, aucun appui affiche 0, trois appuis affichent 3. Bouton rotatif : la position passe de 0 à 5 après un quart de tour, à 20 au bout du tour, puis revient à 15 après un quart de tour dans l'autre sens](/img/diagrams/module-boutons.svg)](pathname:///img/diagrams/module-boutons.svg)

1. Brancher les deux boutons sur le connecteur Jacdac de la carte, dans n'importe quel ordre, puis lancer le premier programme. Sans toucher au bouton carré, le nombre affiché chaque seconde reste à 0.
2. Appuyer plusieurs fois, vite, sur le bouton carré. Le nombre d'appuis arrive à la ligne suivante, puis le compte repart de 0. Si les appuis tombent sur deux secondes, ils se partagent entre deux lignes.
3. Appuyer et garder le bouton carré enfoncé : un seul appui est compté, même si le doigt reste dessus.
4. Lancer le second programme et noter la position affichée. Tourner le bouton rotatif d'un tour complet dans le sens des aiguilles d'une montre : la position augmente de 20. Revenir d'un quart de tour : elle baisse de 5.
5. Appuyer sur le bouton rotatif sans le tourner : le nombre d'appuis passe à 1 sur une ligne, puis revient à 0. La position ne change pas.

## Les boutons du Climate Action Kit {#climate-action-kit}

Les mêmes programmes lisent deux modules du Climate Action Kit de Forward Education, sans rien y changer :

- le bouton rotatif (Dial Button) avec `RotaryButton` ;
- la touche tactile (Touch Sensor) avec `KeycapButton` : poser le doigt sur les cercles compte comme un appui.

<PhotosJacdac modules={['dial-button', 'touch-sensor']} />

Le sens de rotation du Dial Button n'a pas encore été vérifié sur un vrai module : si `position()` diminue dans le sens des aiguilles d'une montre, prendre la valeur opposée.

## Appuyé, appui, relâchement

Trois questions différentes, selon ce que fait le programme :

- `is_pressed()` : le bouton est-il enfoncé maintenant ? Pour une action qui dure tant qu'on appuie.
- `was_pressed()` : y a-t-il eu un appui depuis le dernier appel ? Vrai une seule fois par appui, même si le programme dormait au moment de l'appui. Pour réagir à chaque appui.
- `was_released()` : la même chose pour le relâchement.

L'écoute en arrière-plan commence au premier appel d'une méthode de l'objet. Un programme qui dort avant de lire le bouton appelle d'abord `is_connected()`, pour que les appuis faits pendant ce sommeil comptent.

## Méthodes

| Méthode                  | Bouton   | Rôle                                                     |
| ------------------------ | -------- | -------------------------------------------------------- |
| `KeycapButton(number=0)` | carré    | l'objet du bouton carré                                  |
| `RotaryButton(number=0)` | rotatif  | l'objet du bouton rotatif                                |
| `is_pressed()`           | les deux | `True` tant que le bouton est enfoncé                    |
| `was_pressed()`          | les deux | `True` une fois par appui depuis le dernier appel        |
| `was_released()`         | les deux | `True` une fois par relâchement depuis le dernier appel  |
| `get_presses()`          | les deux | le nombre d'appuis depuis le dernier appel (255 au plus) |
| `position()`             | rotatif  | la position, en crans (20 par tour)                      |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).

## Voir aussi

- [Plusieurs modules du même type](./plusieurs-modules.md) : deux boutons carrés, gauche et droite.
