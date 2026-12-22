---
title: Buzzer
sidebar_position: 1
description: 'Jouer une note ou une mélodie avec le buzzer de la carte.'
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

Pour aller plus loin : [trois mélodies](/docs/software/arduino/projets/musique/melodie) au choix des boutons, et [une mélodie qui accélère](/docs/software/arduino/projets/musique/roi-de-la-montagne).

**En faire un projet** : [La mélodie de Tetris](/docs/software/arduino/projets/musique/melodie-tetris), [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player), [Envoyer du Morse](/docs/software/arduino/projets/musique/envoyer-du-morse).
