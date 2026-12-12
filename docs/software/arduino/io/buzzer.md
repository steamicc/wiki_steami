---
title: Buzzer
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore frequence duree melodie -->

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [Entrées et sorties](/docs/software/arduino/io).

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
