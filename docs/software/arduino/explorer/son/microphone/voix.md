---
title: Détecter la voix
sidebar_position: 4
description: "La LED verte s'allume tant que quelqu'un parle."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Dbfs -->

# Détecter la voix

Ce croquis allume la LED verte tant que quelqu'un parle près de la carte, et ne réagit ni aux coups ni au bruit de fond.

**Ce qu'on observe** : la console écrit `Parler près de la carte.`, puis, deux fois par seconde, une ligne d'état sous la forme `niveau … dBFS  fond … dBFS  passages par zéro …` : le niveau des 20 dernières millisecondes, le bruit de fond suivi par le programme et le taux de passages par zéro. Parler près de la carte : après un court délai, la LED RGB s'allume en vert et la console écrit `Voix`. Quand la parole s'arrête, la LED reste allumée encore 400 ms, puis s'éteint, et la console écrit `Silence (parole de … ms)` avec la durée de la parole. Un claquement de mains ou un coup sur la table, trop bref, ne suffit pas à allumer la LED.

```cpp file=.external/arduino-steami-sample/examples/imp34dt05/voice-activity-detector/voice-activity-detector.ino

```

**Comment ça marche** : le programme lit lui-même les échantillons du microphone, avec `read()` (voir [Les échantillons](/docs/software/arduino/explorer/son/microphone/echantillons)). Il les range par **trames** de 320 échantillons (`FRAME_SAMPLES`), soit 20 ms de son, dans le tableau `frame`. Comme `read()` n'attend pas, chaque tour de `loop()` ajoute à la trame les échantillons arrivés depuis le tour précédent, à la suite de ceux déjà rangés (`filled` les compte) ; le programme ne traite la trame qu'une fois pleine. Le driver ne garde que 64 ms d'échantillons : le traitement d'une trame doit rester nettement plus court, sinon des échantillons se perdent.

Pour chaque trame, `computeRms()` puis `rmsToDbfs()` donnent son niveau en dBFS, et `zeroCrossingRate()` la part des paires d'échantillons consécutifs qui changent de signe. Une trame compte comme de la voix à deux conditions :

- **assez forte** : son niveau dépasse le bruit de fond d'au moins 10 dB (`MARGIN_DB`), et vaut au moins −55 dBFS (`MIN_VOICE_DBFS`) ;
- **voisée** : le taux de passages par zéro ne dépasse pas 0,25 (`MAX_CROSSING_RATE`). Une sinusoïde de fréquence f donne un taux de 2 × f / 16 000 : 0,25 correspond à 2000 Hz. Les voyelles portent l'essentiel de leur énergie sous 1 kHz et changent peu de signe ; un souffle ou un froissement change de signe bien plus souvent.

La LED ne s'allume qu'après 4 trames de voix de suite (`ATTACK_FRAMES`), soit 80 ms : un claquement ou un coup, trop bref, ne compte pas. Elle reste allumée 400 ms après la dernière trame de voix (`HANGOVER_MS`), pour passer les courtes pauses entre les mots. La durée écrite par `Silence (parole de … ms)` va du moment où la LED s'allume à la dernière trame de voix, sans ces 400 ms. `LED_GREEN` est le canal vert de la LED RGB (voir [Noms des broches](/docs/software/arduino/apprendre/premiers-programmes#noms-des-broches)).

Le bruit de fond, `background`, part du niveau de la première trame, puis suit le niveau des trames à trois vitesses. Après une trame plus calme, il fait 20 % du chemin vers son niveau (`FLOOR_DOWN`) : il descend vite quand la pièce devient plus calme. Après une trame plus forte, il n'en fait que 1 % (`FLOOR_UP`), et monte en 2 secondes environ (100 trames) ; après une trame de voix, 0,1 % seulement (`FLOOR_UP_VOICE`), soit 20 secondes environ. Un long discours n'est ainsi pas pris pour du bruit de fond, alors qu'un nouveau bruit continu, comme un ventilateur, finit par y entrer. Les lignes d'état, écrites toutes les 25 trames (`REPORT_FRAMES`), servent à régler ces constantes pour la pièce : par exemple, relever `MARGIN_DB` si la LED s'allume sans parole.

<EssayerExemple id="imp34dt05/voice-activity-detector" source="sample" />
