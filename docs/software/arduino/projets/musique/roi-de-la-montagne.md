---
title: Une mélodie qui accélère
sidebar_position: 5
description: "« Dans l'antre du roi de la montagne », de plus en plus vite et haut."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Edvard -->

# Une mélodie qui accélère

« Dans l'antre du roi de la montagne », d'Edvard Grieg (1875), répète le même air, de plus en plus vite et de plus en plus haut. Le programme ne l'écrit qu'une fois, puis le joue trois fois en changeant deux nombres :

- **la hauteur** : multiplier une fréquence par 2 fait monter d'une octave ;
- **la vitesse** : après chaque phrase, la durée d'une croche est multipliée par 0,87.

![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, d'abord étalé sur 19 secondes et grave, puis plus haut et plus court, enfin très haut et resserré sur 8 secondes, avant les accords de la fin](/img/diagrams/roi-de-la-montagne.svg)

```cpp file=.external/arduino-steami-sample/examples/io/roi-de-la-montagne/roi-de-la-montagne.ino

```

<EssayerExemple id="io/roi-de-la-montagne" source="sample" />

Le programme s'arrête tout seul au bout de 43 secondes. Pour l'arranger à sa façon, changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du croquis.

**En MicroPython** : [Une mélodie qui accélère](/docs/software/micropython/projets/musique/roi-de-la-montagne).

**Pour comprendre** : [Buzzer](/docs/software/arduino/explorer/son/buzzer).
