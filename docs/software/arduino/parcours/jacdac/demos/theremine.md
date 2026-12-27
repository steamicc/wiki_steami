---
title: 'Thérémine avec des modules Jacdac'
sidebar_label: Thérémine
sidebar_position: 6
description: 'Démo Jacdac sur la carte STeaMi en Arduino : un instrument de musique, le curseur choisit la note et la main au-dessus du capteur de lumière la fait trembler.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore Jacdac jacdac Keycap thérémine divmod frequence theremine -->

# Thérémine avec des modules Jacdac

![Un personnage bouge les mains au-dessus d'une boîte à antenne ; des notes en sortent et un autre écoute](/img/software/jacdac/demo-theremine-banniere.webp)

Un instrument de musique sans clavier. Le curseur choisit la note, sur la gamme de do majeur et deux octaves : le buzzer de la carte la joue en continu, l'anneau de LED prend sa couleur et l'écran affiche son nom. Approcher la main du capteur de lumière, sans le toucher, fait trembler la note (vibrato) : plus la main cache le capteur, plus la note tremble. Le bouton carré coupe et remet le son.

<video src="/img/software/jacdac/theremine.webm" poster="/img/software/jacdac/theremine.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de l'écran et des modules : le curseur change la note, l'écran affiche son nom et l'anneau prend sa couleur"></video>

## Matériel

- [curseur](../curseur.md) (Slider) ;
- [capteur de lumière](../lumiere.md) (Light Sensor) ;
- [anneau de LED](../anneau.md) (RGB Ring) ;
- [bouton carré](../boutons.md) (Keycap Button).

Le croquis mesure la lumière de la pièce à sa première lecture : ne pas cacher le capteur au démarrage.

## Montage

[![La carte, le curseur, le capteur de lumière, l'anneau de LED et le bouton carré sont sur un même câble. Main loin du capteur, la note est stable. Main proche, elle tremble un peu. Capteur presque caché, elle tremble beaucoup](/img/diagrams/jacdac-theremine.svg)](pathname:///img/diagrams/jacdac-theremine.svg)

1. Brancher les quatre modules sur le connecteur Jacdac de la carte, dans n'importe quel ordre.
2. Poser le capteur de lumière à plat, avec assez de place pour passer la main au-dessus.
3. Placer le curseur sous l'autre main : une main choisit la note, l'autre la fait trembler.

## Essayer

1. Lancer le croquis : une note sonne tout de suite, sans s'arrêter. L'écran affiche son nom.
2. Faire glisser le curseur lentement d'un bout à l'autre : quinze notes se suivent, et l'anneau change de couleur à chacune.
3. S'arrêter sur une note, puis descendre la main vers le capteur de lumière, sans le toucher : la note tremble de plus en plus.
4. Retirer la main : la note redevient stable. Si elle tremble encore, la lumière de la pièce a baissé : relancer le croquis.
5. Appuyer sur le bouton carré : le son s'arrête. Un autre appui le remet.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac-theremine/jacdac-theremine.ino

```

<EssayerExemple id="communication/jacdac-theremine" source="sample" />

## Comment ça marche

- La position du curseur, de 0 à 100 %, est découpée en 15 notes : de do à do, deux octaves plus haut. `rang / 7` donne l'octave et `rang % 7` la note dans la gamme.
- La fréquence d'une note vient de celle du do du milieu (261,63 Hz) : chaque demi-ton la multiplie par `pow(2, 1 / 12.0)`, et chaque octave la double.
- L'ombre de la main est la part de lumière perdue par rapport à la lumière de la pièce, de 0 (pas de main) à 1 (capteur caché). Elle règle l'amplitude d'une petite oscillation de la fréquence, jusqu'à 4 %.
- `tone(SPEAKER, frequence)` sans durée joue la note jusqu'au prochain appel ; `noTone(SPEAKER)` coupe le son.

:::tip[Sans Jacdac, il faudrait…]

Câbler un potentiomètre sur une entrée analogique, une photorésistance avec son pont diviseur sur une autre, et un ruban de LED en plus. Ici, la main joue au-dessus d'un module posé où l'on veut, au bout de son câble.

:::

## Pour aller plus loin

- Changer de gamme dans `DEMI_TONS` et `NOMS` : la gamme pentatonique, cinq notes (`0, 2, 4, 7, 9`), sonne juste quelles que soient les notes enchaînées. Remplacer alors 7 par 5 dans la taille des deux tableaux, dans `rang / 7` et dans `rang % 7`.
- Remplacer le vibrato par un changement d'octave quand la main cache le capteur.
