---
title: 'asyncio : plusieurs tâches à la fois'
sidebar_position: 7
description: 'Mener plusieurs tâches en même temps dans un programme.'
---

<!-- cspell:ignore asyncio aioble delai -->

# `asyncio` : plusieurs tâches à la fois

![Un cuisinier surveille à la fois deux casseroles, un four et un minuteur](/img/software/explorer/taches-banniere.webp)

`asyncio` fait tourner plusieurs tâches dans un même programme, chacune à son rythme, sans timer ni callback : une tâche s'interrompt à chaque `await` et laisse la main aux autres. Le paquet est gelé dans le firmware ; c'est aussi sur lui que repose `aioble`, la bibliothèque Bluetooth.

Le programme suivant fait trois choses en même temps, pendant 30 secondes : il fait clignoter la LED bleue, affiche la température sur l'écran toutes les deux secondes et compte les appuis sur le bouton A. Il passe par `steami.Screen` et `steami.Temperature` : le même programme tourne sur V1a, V1b et V1c.

```python file=.external/micropython-steami-sample/examples/avance/trois-taches/main.py

```

**Dossier** : <LienSample id="avance/trois-taches" />.

## Essayer

[![Sur la même frise de cinq secondes, la LED bleue fait un éclat par seconde, l'écran affiche la température toutes les 2 s, le bouton A est compté à chaque appui](/img/diagrams/avance-taches.svg)](pathname:///img/diagrams/avance-taches.svg)

1. Lancer le programme : la LED bleue fait un éclat bref par seconde, et l'écran affiche le titre `asyncio` et la température.
2. Appuyer plusieurs fois sur le bouton A : la console écrit `Appuis sur A : 1`, puis 2, puis 3, pendant que la LED continue de clignoter. Un appui peut compter deux fois si le contact rebondit.
3. Réchauffer la carte en la tenant dans les mains : la température change à l'écran, au plus une fois toutes les deux secondes.
4. Au bout de 30 secondes, le programme se termine et la LED reste éteinte. Le relancer pour recommencer.

## Comment ça marche

Ce qu'il faut savoir :

- les tâches se partagent le temps de façon **coopérative** : une tâche qui ne fait pas d'`await` bloque toutes les autres. Dans une tâche, attendre avec `await asyncio.sleep()` ou `await asyncio.sleep_ms()`, jamais avec `time.sleep()`. Un appel long sans `await`, comme `screen.show()` (environ 74 ms sur la V1c), retarde d'autant les autres tâches ;
- `asyncio.ThreadSafeFlag` est le pont entre une interruption et les tâches : le callback appelle `set()`, une tâche attend avec `await flag.wait()`. Un `asyncio.Event` ordinaire ne doit pas être levé depuis une interruption ;
- `asyncio.run()` laisse les tâches non terminées dans la boucle d'événements : `asyncio.new_event_loop()` les efface, pour qu'un nouveau lancement depuis le REPL reparte d'une boucle vide ;
- `asyncio.wait_for(tache, delai)` borne la durée d'une attente, `asyncio.gather()` attend plusieurs tâches.
