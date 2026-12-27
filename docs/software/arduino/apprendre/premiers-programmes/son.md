---
title: Jouer un son
sidebar_position: 3
description: 'Une note tant que le bouton est appuyé.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Jouer un son

Le buzzer joue un la, 440 Hz, tant que le bouton A est appuyé.

![Deux courbes l’une sous l’autre. En haut, le bouton A est appuyé trois fois, plus ou moins longtemps. En bas, le buzzer reçoit un signal carré pendant chaque appui, et rien entre les appuis.](/img/diagrams/bases-son.svg)

`tone(broche, fréquence)` produit un signal carré à la fréquence demandée, en hertz. `tone(broche, fréquence, durée)` s'arrête seul après la durée indiquée en millisecondes.

```cpp file=.external/arduino-steami-sample/examples/io/jouer-son/jouer-son.ino

```

<EssayerExemple id="io/jouer-son" source="sample" />

Pour jouer une mélodie, enchaîner des appels à `tone()` avec une durée, séparés par des `delay()` un peu plus longs que chaque note.

**La suite** : [Écrire à l'écran](/docs/software/arduino/apprendre/premiers-programmes/texte)
