---
title: Le piano au D-PAD
sidebar_position: 8
description: "Une note par direction, jouée tant qu'elle est tenue."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le piano au D-PAD

Jouer du piano sur la croix, avec quatre notes et deux octaves.

**Matériel** : la carte seule.

## Jouer

[![Les quatre notes de la croix : haut do, droite ré, bas mi, gauche fa](/img/diagrams/projet-piano.svg)](pathname:///img/diagrams/projet-piano.svg)

1. Garder une direction de la croix appuyée : la note dure tant que le bouton est tenu.
2. Appuyer sur une deuxième direction en même temps : la note monte d'une octave.
3. Jouer do, ré, mi, fa, puis fa, mi, ré, do.
4. Appuyer sur le **bouton MENU** pour arrêter.

## Dans la console

La note en cours, par exemple `Note : HAUT - 262 Hz (octave basse)`.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/dpad-piano/dpad-piano.ino

```

<EssayerExemple id="mcp23009e/dpad-piano" source="sample" />

## Comprendre le croquis

- **Pourquoi une seule note à la fois ?** Le buzzer ne peut jouer qu'une fréquence. Avec deux directions tenues, le croquis garde la première dans l'ordre haut, droite, bas, gauche.
- **Comment monter d'une octave ?** En doublant la fréquence : le do passe de 262 à 523 hertz.
- **Comment la note dure-t-elle aussi longtemps que l'appui ?** `tone()` sans durée lance un son qui ne s'arrête pas tout seul. Le croquis le coupe quand le bouton est relâché.

**En MicroPython** : [Le piano au D-PAD](/docs/software/micropython/projets/musique/dpad-piano), avec les mêmes notes ; la console y donne les noms des boutons en anglais.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
