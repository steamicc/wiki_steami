---
title: Le lecteur de musique
sidebar_position: 9
description: 'Choisir une des quatre mélodies avec le D-PAD.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Tetris -->

# Le lecteur de musique

Chaque bouton du D-PAD joue une courte mélodie, inspirée d'un jeu vidéo : haut pour Tetris, bas pour Mario, gauche pour Zelda, droite pour Pokémon.

**Ce qu'on observe** : la console écrit `Lecteur de mélodies — HAUT : Tetris, BAS : Mario, GAUCHE : Zelda, DROITE : Pokémon.` Chaque mélodie dure de 3 à 4,5 s environ. Pendant qu'elle joue, les boutons ne font rien ; un bouton gardé enfoncé relance la mélodie dès qu'elle se termine. La console n'écrit rien d'autre.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/music-player/music-player.ino

```

**Comment ça marche** : une table (`kMelodies`) associe chaque broche du D-PAD à la fonction qui joue sa mélodie. `loop()` parcourt cette table toutes les 100 ms et joue la mélodie du premier bouton trouvé enfoncé. La table est rangée par numéro de broche : si deux boutons sont enfoncés ensemble, c'est droite (GP4) qui l'emporte, puis bas, gauche et haut.

Chaque mélodie est une liste de fréquences, en hertz (`NOTE_A4` vaut 440 Hz, le la du diapason), et une liste de durées, en millisecondes. Pour chaque note, `tone(SPEAKER, fréquence, durée)` lance le son, qui s'arrête seul après la durée, puis `delay(durée * 1.3)` attend 30 % de plus : ce court silence sépare les notes (voir [Jouer un son](/docs/software/arduino/apprendre/premiers-programmes/son)). Dans la mélodie de Mario, une fréquence `0` est un silence. Tant que `delay()` attend, le programme ne lit pas les boutons : c'est pourquoi une mélodie va toujours jusqu'au bout.

Ce croquis appelle `setup()` du composant du D-PAD, le MCP23009E, avant `begin()`. Or `begin()` redémarre le composant, ce qui efface les réglages faits juste avant, dont la résistance de rappel interne. Les boutons restent lisibles grâce aux résistances de rappel de la carte, celles du schéma de la V1b (voir [Le pilote en bref](/docs/software/arduino/reference/exemples/mcp23009e#le-driver-en-bref)). Dans un nouveau programme, on appelle `begin()` d'abord, puis `setup()`.

**En MicroPython** : [Le lecteur de musique](/docs/software/micropython/projets/musique/music-player), avec les mêmes mélodies.

<EssayerExemple id="mcp23009e/music-player" source="sample" />

**Pour comprendre** : [Buzzer](/docs/software/arduino/explorer/son/buzzer).
