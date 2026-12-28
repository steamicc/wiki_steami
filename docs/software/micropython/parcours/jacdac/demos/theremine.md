---
title: 'Thérémine avec des modules Jacdac'
sidebar_label: Thérémine
sidebar_position: 6
description: 'Démo Jacdac sur la carte STeaMi en MicroPython : un instrument de musique, le curseur choisit la note et la main au-dessus du capteur de lumière la fait trembler.'
---

<!-- cspell:ignore Jacdac jacdac Keycap thérémine divmod frequence theremine -->

# Thérémine avec des modules Jacdac

![Un personnage bouge les mains au-dessus d'une boîte à antenne ; des notes en sortent et un autre écoute](/img/software/jacdac/demo-theremine-banniere.webp)

:::info Bibliothèque installée par le bouton

Ce programme utilise la bibliothèque `jacdac` : sa base est dans le firmware, le pilote de chaque module s'installe à part. Le bouton **Essayer sur la carte** s'en charge la première fois, en quelques secondes. Avec mpremote ou Thonny, [installer les pilotes](../index.md#installer) d'abord.

:::

Un instrument de musique sans clavier. Le curseur choisit la note, sur la gamme de do majeur et deux octaves : le buzzer de la carte la joue en continu, l'anneau de LED prend sa couleur et l'écran affiche son nom. Approcher la main du capteur de lumière, sans le toucher, fait trembler la note (vibrato) : plus la main cache le capteur, plus la note tremble. Le bouton carré coupe et remet le son.

<video src="/img/software/jacdac/theremine.webm" poster="/img/software/jacdac/theremine.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : le curseur change la note, l'écran affiche son nom et l'anneau prend sa couleur"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

Le programme mesure la lumière de la pièce à sa première lecture : ne pas cacher le capteur au démarrage.

## Montage

[![La carte, le curseur, le capteur de lumière, l'anneau de LED et le bouton carré sont sur un même câble. Main loin du capteur, la note est stable. Main proche, elle tremble un peu. Capteur presque caché, elle tremble beaucoup](/img/diagrams/jacdac-theremine.svg)](pathname:///img/diagrams/jacdac-theremine.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser le capteur de lumière à plat, avec assez de place pour passer la main au-dessus.
3. Placer le curseur sous l'autre main : une main choisit la note, l'autre la fait trembler.

## Essayer

1. Lancer le programme : une note sonne tout de suite, sans s'arrêter. L'écran affiche son nom.
2. Faire glisser le curseur lentement d'un bout à l'autre : quinze notes se suivent, et l'anneau change de couleur à chacune.
3. S'arrêter sur une note, puis descendre la main vers le capteur de lumière, sans le toucher : la note tremble de plus en plus.
4. Retirer la main : la note redevient stable. Si elle tremble encore, la lumière de la pièce a baissé : relancer le programme.
5. Appuyer sur le bouton carré : le son s'arrête. Un autre appui le remet.

## Le programme

```python file=.external/micropython-steami-sample/examples/communication/jacdac-theremine/main.py

```

**Dossier** : <LienSample id="communication/jacdac-theremine" />.

## Comment ça marche

- La position du curseur, de 0 à 100 %, est découpée en 15 notes : de do à do, deux octaves plus haut. `divmod(rang, 7)` donne l'octave et la note dans la gamme.
- La fréquence d'une note vient de celle du do du milieu (261,63 Hz) : chaque demi-ton la multiplie par `2 ** (1 / 12)`, et chaque octave la double.
- L'ombre de la main est la part de lumière perdue par rapport à la lumière de la pièce, de 0 (pas de main) à 1 (capteur caché). Elle règle l'amplitude d'une petite oscillation de la fréquence, jusqu'à 4 %.
- `tone(frequence)` sans durée joue la note jusqu'au prochain appel ; `no_tone()` coupe le son, aussi à la fin du programme.

:::tip[Sans Jacdac, il faudrait…]

Câbler un potentiomètre sur une entrée analogique, une photorésistance avec son pont diviseur sur une autre, et un ruban de LED en plus. Ici, la main joue au-dessus d'un module posé où l'on veut, au bout de son câble.

:::

## Pour aller plus loin

- Changer de gamme dans `DEMI_TONS` et `NOMS` : la gamme pentatonique, cinq notes (`0, 2, 4, 7, 9`), sonne juste quelles que soient les notes enchaînées. Avec cinq notes par octave, remplacer aussi `divmod(rang, 7)` par `divmod(rang, 5)` ; le curseur parcourt alors trois octaves.
- Remplacer le vibrato par un changement d'octave quand la main cache le capteur.
