---
title: Plusieurs tâches à la fois avec millis()
sidebar_position: 7
description: 'Mener plusieurs tâches en même temps dans un programme.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore asyncio -->

# Plusieurs tâches à la fois avec `millis()`

![Un cuisinier surveille à la fois deux casseroles, un four et un minuteur](/img/software/explorer/taches-banniere.webp)

Le cœur STM32duino n'a ni `asyncio` ni système multitâche. Le modèle Arduino est celui de `loop()`, qui tourne sans fin : chaque tâche est une fonction qui ne bloque jamais. Elle regarde l'heure avec `millis()` et ne fait son travail que quand son moment est venu, puis rend la main.

Le croquis suivant fait trois choses en même temps, pendant 30 secondes : il fait clignoter la LED bleue, affiche la température sur l'écran toutes les deux secondes et compte les appuis sur le bouton A. Il passe par `SteamiScreen`, `SteamiTemperature` et `SteamiButtons` : le même croquis tourne sur V1a, V1b et V1c.

```cpp file=.external/arduino-steami-sample/examples/avance/trois-taches/trois-taches.ino

```

<EssayerExemple id="avance/trois-taches" source="sample" />

## Essayer

[![Sur la même frise de cinq secondes, la LED bleue fait un éclat par seconde, l'écran affiche la température toutes les 2 s, le bouton A est compté à chaque appui](/img/diagrams/avance-taches.svg)](pathname:///img/diagrams/avance-taches.svg)

1. Ouvrir le moniteur série à 115200 bauds, puis appuyer sur Reset : la LED bleue fait un éclat bref par seconde, et l'écran affiche le titre `millis()` et la température (ce qui se voit sur la carte est à confirmer).
2. Appuyer plusieurs fois sur le bouton A : le moniteur série écrit `Appuis sur A : 1`, puis 2, puis 3, pendant que la LED continue de clignoter.
3. Réchauffer la carte en la tenant dans les mains : la température change à l'écran, au plus une fois toutes les deux secondes.
4. Au bout de 30 secondes, le moniteur série écrit `Fin` et la LED reste éteinte. Appuyer sur Reset pour recommencer.

## Comment ça marche

Ce qu'il faut savoir :

- les tâches se partagent le temps de façon **coopérative**, comme avec `asyncio` : une tâche qui appelle `delay()` ou attend dans une boucle bloque toutes les autres. Un appel long, comme le dessin de l'écran par `show()`, retarde d'autant les autres tâches ;
- `getPresses()` compte aussi les appuis faits pendant le dessin de l'écran : les boutons A, B et MENU ont leurs interruptions dans `SteamiButtons` (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)). Il joue le rôle du `ThreadSafeFlag` de la version MicroPython ;
- écrire les tests sous la forme `maintenant - dernier >= intervalle`, avec des `unsigned long` : `millis()` repasse à 0 après environ 49,7 jours, et cette différence reste juste par-dessus ce passage, alors qu'un test comme `maintenant >= prochain` se tromperait à ce moment-là ;
- le Bluetooth suit le même modèle : `BLE.poll()`, appelé à chaque tour de `loop()`, traite les échanges en attente (voir [Radio et Bluetooth](../radio/index.md)).
