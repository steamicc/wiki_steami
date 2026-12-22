---
title: Buzzer
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore frequence duree melodie -->

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

Le buzzer de la carte (un transducteur électromagnétique, sur la broche `SPEAKER`) se pilote avec les fonctions `tone()` et `noTone()` d'Arduino :

- `tone(SPEAKER, frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `noTone()` ;
- `tone(SPEAKER, frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `noTone(SPEAKER)` coupe le son.

Un nouveau `tone()` remplace le son en cours. Pour enchaîner des notes, attendre la fin de chacune avec `delay()` avant la suivante :

```cpp file=.external/arduino-steami-sample/examples/io/au-clair-de-la-lune/au-clair-de-la-lune.ino

```

<EssayerExemple id="io/au-clair-de-la-lune" source="sample" />

Le croquis `io/melodie` joue une mélodie joyeuse (bouton A), triste (bouton B) ou épique (bouton MENU) :

```cpp file=.external/arduino-steami-sample/examples/io/melodie/melodie.ino

```

<EssayerExemple id="io/melodie" source="sample" />

## Une mélodie qui accélère {#roi-de-la-montagne}

« Dans l'antre du roi de la montagne », d'Edvard Grieg (1875), répète le même air, de plus en plus vite et de plus en plus haut. Le programme ne l'écrit qu'une fois, puis le joue trois fois en changeant deux nombres :

- **la hauteur** : multiplier une fréquence par 2 fait monter d'une octave ;
- **la vitesse** : après chaque phrase, la durée d'une croche est multipliée par 0,87.

![Hauteur des notes au fil du temps, sur 43 secondes : le même dessin revient trois fois, d'abord étalé sur 19 secondes et grave, puis plus haut et plus court, enfin très haut et resserré sur 8 secondes, avant les accords de la fin](/img/diagrams/roi-de-la-montagne.svg)

```cpp file=.external/arduino-steami-sample/examples/io/roi-de-la-montagne/roi-de-la-montagne.ino

```

<EssayerExemple id="io/roi-de-la-montagne" source="sample" />

Le programme s'arrête tout seul au bout de 43 secondes. Pour l'arranger à sa façon, changer `CROCHE_DEBUT` ou `ACCELERATION`, en haut du croquis.

**En MicroPython** : [Une mélodie qui accélère](../../../micropython/explorer/son/buzzer.md#roi-de-la-montagne).
