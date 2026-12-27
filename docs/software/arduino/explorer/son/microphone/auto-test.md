---
title: Auto-test du buzzer
sidebar_position: 8
description: "La carte joue trois sons et vérifie qu'elle les entend."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Auto-test du buzzer

![Un personnage souffle dans une trompette, la main à l'oreille pour s'entendre ; trois coches vertes sur un tableau](/img/software/explorer/microphone-auto-test-banniere.webp)

La carte écoute son propre buzzer. Le croquis joue 2000, 3000 et 4000 Hz avec `tone()` et, pour chaque son, mesure la fréquence la plus forte entendue par le microphone, placé à côté du buzzer. Un son réussit quand la fréquence mesurée est à 2 % près de celle jouée. Les sons restent entre 2000 et 4000 Hz, la plage utile du buzzer, un petit transducteur électromagnétique qui résonne vers 3 kHz : pour un son plus grave, une harmonique sort plus fort que le son lui-même (1000 Hz s'entend à 3000 Hz). Quand la fréquence mesurée est un multiple de celle jouée, le croquis dit quelle harmonique il a entendue. Le test tourne une fois.

**Matériel** : une carte, V1a, V1b ou V1c.

Écart avec le programme MicroPython : la tolérance est de 2 % au lieu de 1 %. Avec le cœur STM32duino, l'horloge du microphone vient de l'oscillateur interne de 16 MHz, précis à environ 1 %, et non du quartz de la carte.

**En MicroPython** : [Auto-test du buzzer](/docs/software/micropython/explorer/son/microphone/auto-test).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : TEST BUZZER en haut, OK en grands caractères verts, puis 3/3 sons et RESET : refaire](/img/software/arduino/activites/buzzer-self-test-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/buzzer-self-test/buzzer-self-test.ino

```

<EssayerExemple id="activites/buzzer-self-test" source="sample" />

## Essayer

[![Le buzzer joue 2000 Hz ; le microphone entend 2000 Hz ou presque : OK ; il entend 4000 Hz : ÉCHEC, harmonique x2 ; il entend moins de 50 dB SPL : ÉCHEC, trop faible](/img/diagrams/son-auto-test.svg)](pathname:///img/diagrams/son-auto-test.svg)

1. Faire silence, puis lancer le croquis : le moniteur série écrit le niveau de fond de la pièce, en dB SPL, une estimation sans étalonnage.
2. Écouter les trois bips, de plus en plus aigus. L'écran montre la fréquence jouée, et le moniteur série écrit une ligne par son : la fréquence entendue, le niveau et le verdict.
3. Lire le bilan sur l'écran : OK en vert ou ÉCHEC en rouge, avec le nombre de sons reconnus sur 3.
4. Appuyer sur RESET pour refaire le test, cette fois en faisant du bruit près de la carte : un bruit fort peut fausser une mesure et faire échouer un son.
