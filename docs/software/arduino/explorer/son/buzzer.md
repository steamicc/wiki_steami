---
title: Buzzer
sidebar_position: 1
description: 'Jouer une note ou une mélodie avec le buzzer de la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore frequence duree melodie -->

![Un chef d'orchestre dirige un petit buzzer sur une estrade ; deux personnages dansent](/img/software/explorer/buzzer-banniere.webp)

Installation de la bibliothèque STeaMi, origine des croquis et bouton **Essayer sur la carte** : voir [LED, boutons et pads](/docs/software/arduino/explorer/led-boutons).

Le buzzer de la carte (un transducteur électromagnétique, sur la broche `SPEAKER`) se pilote avec les fonctions `tone()` et `noTone()` d'Arduino :

- `tone(SPEAKER, frequence)` joue un signal carré à cette fréquence, en hertz, jusqu'au prochain `tone()` ou `noTone()` ;
- `tone(SPEAKER, frequence, duree_ms)` s'arrête seul au bout de cette durée, en millisecondes, **sans bloquer** : le programme continue pendant le son ;
- `noTone(SPEAKER)` coupe le son.

Un nouveau `tone()` remplace le son en cours. Pour enchaîner des notes, attendre la fin de chacune avec `delay()` avant la suivante :

```cpp file=.external/arduino-steami-sample/examples/io/au-clair-de-la-lune/au-clair-de-la-lune.ino

```

<EssayerExemple id="io/au-clair-de-la-lune" source="sample" />

## Essayer

[![Le début d'Au clair de la lune : do, do, do, ré, mi, ré ; la hauteur de chaque barre est la fréquence, sa longueur est la durée, et un court silence sépare les notes](/img/diagrams/projet-notes.svg)](pathname:///img/diagrams/projet-notes.svg)

1. Lancer le croquis : le buzzer joue le début d'« Au clair de la lune », onze notes en 5 secondes environ. Le moniteur série écrit `Au clair de la lune` au début et `Fin` à la fin.
2. Suivre les six premières notes sur le schéma : le mi est la plus aiguë, et la dernière note de l'air est la plus longue.
3. Dans `AIR`, remplacer le premier `DO` par `MI`, puis relancer : l'air commence par une note plus aiguë.
4. Dans la boucle `for`, remplacer les deux `300` par `150`, puis relancer : l'air va deux fois plus vite.

Pour aller plus loin : [trois mélodies](/docs/software/arduino/projets/musique/melodie) au choix des boutons, et [une mélodie qui accélère](/docs/software/arduino/projets/musique/roi-de-la-montagne).

**En faire un projet** : [La mélodie de Tetris](/docs/software/arduino/projets/musique/melodie-tetris), [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player), [Envoyer du Morse](/docs/software/arduino/projets/musique/envoyer-du-morse).
