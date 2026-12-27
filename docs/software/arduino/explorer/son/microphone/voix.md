---
title: Détecter la voix
sidebar_position: 6
description: "La LED verte s'allume tant que quelqu'un parle."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Dbfs -->

# Détecter la voix

![Une lampe s'allume quand un personnage parle ; à côté d'un autre qui lit en silence, elle reste éteinte](/img/software/explorer/microphone-voix-banniere.webp)

Ce croquis allume la LED verte tant que quelqu'un parle près de la carte, et ne réagit ni aux coups ni au bruit de fond.

```cpp file=.external/arduino-steami-sample/examples/imp34dt05/voice-activity-detector/voice-activity-detector.ino

```

<EssayerExemple id="imp34dt05/voice-activity-detector" source="sample" />

## Essayer

[![Courbe du niveau sonore : un claquement, trop bref, laisse la LED éteinte ; une voix à plus de 10 dB au-dessus du bruit de fond l'allume, une courte pause ne l'éteint pas, et elle s'éteint 400 ms après la fin de la parole](/img/diagrams/son-voix.svg)](pathname:///img/diagrams/son-voix.svg)

1. Lancer le croquis et faire silence : le moniteur série écrit `Parler près de la carte.`, puis, deux fois par seconde, une ligne d'état sous la forme `niveau … dBFS  fond … dBFS  passages par zéro …`. Ce sont le niveau des 20 dernières millisecondes, le bruit de fond suivi par le croquis et le taux de passages par zéro.
2. Parler près de la carte : après un court délai, la LED s'allume en vert et le moniteur série écrit `Voix`.
3. Se taire : la LED reste allumée encore 400 ms, puis s'éteint. Le moniteur série écrit `Silence (parole de … ms)`, avec la durée de la parole.
4. Taper une fois dans les mains, ou donner un coup sur la table : ce bruit est trop bref, la LED reste éteinte.

## Comment ça marche

Le programme lit lui-même les échantillons du microphone, avec `read()` (voir [Les échantillons](/docs/software/arduino/explorer/son/microphone/echantillons)). Il les range par **trames** de 320 échantillons (`FRAME_SAMPLES`), soit 20 ms de son, dans le tableau `frame`. Comme `read()` n'attend pas, chaque tour de `loop()` ajoute à la trame les échantillons arrivés depuis le tour précédent, à la suite de ceux déjà rangés (`filled` les compte) ; le programme ne traite la trame qu'une fois pleine. Le pilote ne garde que 64 ms d'échantillons : le traitement d'une trame doit rester nettement plus court, sinon des échantillons se perdent.

Pour chaque trame, `computeRms()` puis `rmsToDbfs()` donnent son niveau en dBFS, et `zeroCrossingRate()` la part des paires d'échantillons consécutifs qui changent de signe. Une trame compte comme de la voix à deux conditions :

- **assez forte** : son niveau dépasse le bruit de fond d'au moins 10 dB (`MARGIN_DB`), et vaut au moins −55 dBFS (`MIN_VOICE_DBFS`) ;
- **voisée** : le taux de passages par zéro ne dépasse pas 0,25 (`MAX_CROSSING_RATE`). Une sinusoïde de fréquence f donne un taux de 2 × f / 16 000 : 0,25 correspond à 2000 Hz. Les voyelles portent l'essentiel de leur énergie sous 1 kHz et changent peu de signe ; un souffle ou un froissement change de signe bien plus souvent.

La LED ne s'allume qu'après 4 trames de voix de suite (`ATTACK_FRAMES`), soit 80 ms : un claquement ou un coup, trop bref, ne compte pas. Elle reste allumée 400 ms après la dernière trame de voix (`HANGOVER_MS`), pour passer les courtes pauses entre les mots. La durée écrite par `Silence (parole de … ms)` va du moment où la LED s'allume à la dernière trame de voix, sans ces 400 ms. `LED_GREEN` est le canal vert de la LED RGB (voir [Noms des broches](/docs/software/arduino/explorer/led-boutons#noms-des-broches)).

Le bruit de fond, `background`, part du niveau de la première trame, puis suit le niveau des trames à trois vitesses. Après une trame plus calme, il fait 20 % du chemin vers son niveau (`FLOOR_DOWN`) : il descend vite quand la pièce devient plus calme. Après une trame plus forte, il n'en fait que 1 % (`FLOOR_UP`), et monte en 2 secondes environ (100 trames) ; après une trame de voix, 0,1 % seulement (`FLOOR_UP_VOICE`), soit 20 secondes environ. Un long discours n'est ainsi pas pris pour du bruit de fond, alors qu'un nouveau bruit continu, comme un ventilateur, finit par y entrer. Les lignes d'état, écrites toutes les 25 trames (`REPORT_FRAMES`), servent à régler ces constantes pour la pièce : par exemple, relever `MARGIN_DB` si la LED s'allume sans parole.
