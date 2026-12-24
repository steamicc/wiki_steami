---
title: Une mélodie qui accélère
sidebar_position: 5
description: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Edvard -->

# Une mélodie qui accélère

Écouter la carte jouer « Dans l'antre du roi de la montagne », d'Edvard Grieg (1875) : le même air revient trois fois, de plus en plus vite et de plus en plus haut.

**Matériel** : la carte seule.

## Écouter

[![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, de plus en plus haut et de plus en plus resserré](/img/diagrams/roi-de-la-montagne.svg)](pathname:///img/diagrams/roi-de-la-montagne.svg)

1. Démarrer le croquis et écouter. Le morceau dure 43 secondes, puis le croquis s'arrête.
2. Suivre les trois tours sur le schéma.
3. Changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du croquis, et recommencer.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/io/roi-de-la-montagne/roi-de-la-montagne.ino

```

<EssayerExemple id="io/roi-de-la-montagne" source="sample" />

## Comprendre le croquis

- **L'air est-il écrit trois fois ?** Non, une seule. Le croquis le joue trois fois en changeant deux nombres.
- **Comment le rendre plus haut ?** En multipliant toutes les fréquences par 2 : l'air monte d'une **octave**. On reconnaît les mêmes notes, en plus aigu.
- **Comment le rendre plus rapide ?** Après chaque phrase, la durée d'une croche est multipliée par 0,87 : elle raccourcit un peu à chaque fois.

**En MicroPython** : [Une mélodie qui accélère](/docs/software/micropython/projets/musique/roi-de-la-montagne).

**Pour comprendre** : [Buzzer](/docs/software/arduino/explorer/son/buzzer).
