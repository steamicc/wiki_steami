---
title: Plusieurs tâches à la fois avec millis()
sidebar_position: 7
description: 'Mener plusieurs tâches en même temps dans un programme.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore asyncio -->

# Plusieurs tâches à la fois avec `millis()`

Le cœur STM32duino n'a ni `asyncio` ni système multitâche. Le modèle Arduino est celui de `loop()`, qui tourne sans fin : chaque tâche est une fonction qui ne bloque jamais. Elle regarde l'heure avec `millis()` et ne fait son travail que quand son moment est venu, puis rend la main.

Le croquis suivant fait trois choses en même temps, pendant 30 secondes : il fait clignoter la LED bleue, affiche la température sur l'écran toutes les deux secondes et compte les appuis sur le bouton A. Il passe par `SteamiScreen`, `SteamiTemperature` et `SteamiButtons` : le même croquis tourne sur V1a, V1b et V1c.

```cpp file=.external/arduino-steami-sample/examples/avance/trois-taches/trois-taches.ino

```

<EssayerExemple id="avance/trois-taches" source="sample" />

Sur une V1c, le croquis a tourné 30 secondes puis écrit `Fin`, sans message d'erreur. La LED bleue doit s'allumer brièvement une fois par seconde, et l'écran montrer le titre `millis()` et la température, redessinée toutes les 2 secondes : ce qui se voit sur la carte est à confirmer.

Ce qu'il faut savoir :

- les tâches se partagent le temps de façon **coopérative**, comme avec `asyncio` : une tâche qui appelle `delay()` ou attend dans une boucle bloque toutes les autres. Un appel long, comme le dessin de l'écran par `show()`, retarde d'autant les autres tâches ;
- `getPresses()` compte aussi les appuis faits pendant le dessin de l'écran : les boutons A, B et MENU ont leurs interruptions dans `SteamiButtons` (voir [Ne perdre aucun appui](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)). Il joue le rôle du `ThreadSafeFlag` de la version MicroPython ;
- écrire les tests sous la forme `maintenant - dernier >= intervalle`, avec des `unsigned long` : `millis()` repasse à 0 après environ 49,7 jours, et cette différence reste juste par-dessus ce passage, alors qu'un test comme `maintenant >= prochain` se tromperait à ce moment-là ;
- le Bluetooth suit le même modèle : `BLE.poll()`, appelé à chaque tour de `loop()`, traite les échanges en attente (voir [Radio et Bluetooth](../radio/index.md)).
