---
title: "L'anneau de LED Jacdac"
sidebar_label: Anneau de LED
sidebar_position: 2
description: 'Le module Jacdac RGB Ring sur la carte STeaMi en MicroPython : couleurs, pixels, luminosité.'
---

<!-- cspell:ignore Jacdac jacdac KittenBot -->

# L'anneau de LED Jacdac

![Un grand anneau porte huit boules de couleurs différentes ; un personnage en peint une au pinceau](/img/software/jacdac/jacdac-anneau-banniere.webp)

:::info Bibliothèque installée par le bouton

Ces programmes utilisent la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](./index.md#installer) d'abord.

:::

Le module RGB Ring du kit Jacdac A de KittenBot est un anneau de LED de couleur. Chaque LED (un pixel) prend une couleur donnée par ses trois composantes rouge, verte et bleue, de 0 à 255.

<PhotosJacdac modules={['rgb-ring']} />

## Le programme

Ce programme allume l'anneau en rouge, en vert puis en bleu, une seconde chacun, puis en jaune pixel par pixel, et l'éteint :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-anneau/main.py

```

**Dossier** : <LienSample id="communication/jacdac-anneau" />.

## Essayer

[![La carte et l'anneau de LED sont reliés par un câble. Tout l'anneau est rouge, puis vert, puis bleu, une seconde chaque fois. Les LED passent ensuite au jaune une par une, puis l'anneau s'éteint](/img/diagrams/module-anneau.svg)](pathname:///img/diagrams/module-anneau.svg)

1. Brancher l'anneau sur le connecteur Jacdac de la carte, puis lancer le programme. Le nombre de LED, 8, s'affiche dans la console.
2. Regarder les trois premières couleurs. Tout l'anneau devient rouge, puis vert, puis bleu, une seconde chaque fois.
3. Regarder la suite de près : les LED bleues deviennent jaunes une par une, en moins d'une seconde. Puis tout s'éteint.
4. Mélanger deux couleurs : dans le programme, remplacer `0, 255, 0` par `255, 0, 255`, puis le relancer. Après le rouge, l'anneau n'est plus vert mais magenta, un mélange de rouge et de bleu.

## Comment ça marche

Une couleur est un tuple `(r, g, b)` : `(255, 0, 0)` est le rouge, `(255, 255, 0)` le jaune. Une valeur hors de 0 à 255 est ramenée dans cet intervalle.

- `fill(couleur)` allume tout l'anneau d'un coup ; `clear()` l'éteint.
- `set_pixel(i, couleur)` change un seul pixel, numéroté de 0 à `num_pixels() - 1`, dans une mémoire de l'objet : rien ne change sur l'anneau avant `show()`, qui envoie tous les pixels d'un coup. Préparer plusieurs pixels puis appeler `show()` une fois évite que l'anneau se dessine en plusieurs étapes.
- Le bloc `try` / `finally` éteint l'anneau à la fin du programme, même arrêté par Ctrl-C.

## Avec le capteur de lumière

Ce programme rend l'anneau d'autant plus bleu que le [capteur de lumière](./lumiere.md) reçoit de lumière. `light_level()` donne un pourcentage, que `* 255 / 100` convertit en composante bleue :

```python file=.external/micropython-steami-sample/examples/communication/jacdac-lumiere-anneau/main.py

```

**Dossier** : <LienSample id="communication/jacdac-lumiere-anneau" />.

Sans le capteur, `light_level()` vaut `nan`, et `fill()` ignore une couleur qui contient `nan` : l'anneau garde sa couleur, et le programme continue.

## L'anneau du Climate Action Kit {#climate-action-kit}

Le module LED Lights du Climate Action Kit de Forward Education porte aussi huit LED en cercle. Il se commande avec la même classe `RgbRing`, sans rien changer aux programmes.

<PhotosJacdac modules={['led-lights']} />

## Luminosité et alimentation

L'anneau démarre vers 10 % de luminosité. `set_brightness(pourcentage)` la change, de 0 à 100. La bibliothèque plafonne le courant des LED, car le connecteur Jacdac alimente tous les modules avec peu de courant (voir [Alimentation](./index.md#alimentation)).

## Méthodes

| Méthode                       | Rôle                                                   |
| ----------------------------- | ------------------------------------------------------ |
| `RgbRing(number=0)`           | l'objet de l'anneau                                    |
| `fill(couleur)`               | tout l'anneau d'une couleur, tout de suite             |
| `clear()`                     | éteint l'anneau, tout de suite                         |
| `set_pixel(i, couleur)`       | la couleur du pixel `i`, affichée au prochain `show()` |
| `show()`                      | envoie les pixels à l'anneau                           |
| `set_brightness(pourcentage)` | la luminosité, de 0 à 100                              |
| `num_pixels()`                | le nombre de pixels de l'anneau                        |

Comme tous les objets de module, il a aussi `is_connected()`, `identify()` et `device_id()` (voir [Lister les modules](./index.md#lister-les-modules)). Sans le module, les lectures valent `nan` et le programme continue (voir [Module absent](./index.md#module-absent)).
