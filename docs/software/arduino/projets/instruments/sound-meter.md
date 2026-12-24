---
title: Sonomètre
sidebar_position: 8
description: 'Le niveau sonore sur une jauge verte, jaune ou rouge.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Sonomètre

Mesurer le bruit autour de soi : dans la classe, dans la cour, pendant une récréation.

**Matériel** : la carte seule.

## Essayer

[![La jauge va de 30 à 100 dB. Elle est verte jusqu'à 60 dB, jaune de 60 à 80 dB et rouge au-delà](/img/diagrams/projet-sonometre.svg)](pathname:///img/diagrams/projet-sonometre.svg)

1. Faire silence et lire le niveau de la pièce.
2. Parler normalement, puis plus fort : la jauge monte et change de couleur.
3. Taper dans ses mains, puis lire le maximum en bas de l'écran.
4. Comparer plusieurs endroits. Redémarrer le croquis pour remettre le maximum à zéro.

## À l'écran

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SON en haut d'une jauge en arc graduée de 30 à 100, remplie en vert jusqu'en haut à gauche, le niveau 58 en grands chiffres, dB SPL en dessous et max 84 en bas](/img/software/arduino/activites/sound-meter-v1c.webp)

</Release>
</ReleaseTabs>

Au centre, le niveau du bruit en décibels (dB). Tout autour, une jauge verte, jaune ou rouge. En bas, le niveau le plus fort depuis le départ. Sur une V1a ou une V1b, les couleurs sont des gris.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/activites/sound-meter/sound-meter.ino

```

<EssayerExemple id="activites/sound-meter" source="sample" />

## Comprendre le croquis

- **Que mesure la carte ?** Le microphone écoute pendant 0,2 seconde, puis donne le niveau moyen du bruit. La carte recommence aussitôt : cinq mesures par seconde.
- **Le nombre est-il exact ?** Non, c'est une estimation, faite sans étalonnage. Elle convient pour comparer deux endroits, pas pour vérifier un règlement.
- **Quelles sont ses limites ?** Autour de 30 dB, le microphone n'entend plus que son propre bruit. Au-delà de 100 dB, il est dépassé et la jauge reste pleine.

**En MicroPython** : [Sonomètre](/docs/software/micropython/projets/instruments/sound-meter).

**Pour comprendre la mesure** : [Le niveau sonore](/docs/software/arduino/explorer/son/microphone/niveau).
