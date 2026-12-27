---
title: 'Exemple radio_messages.py : messages radio'
sidebar_position: 3
sidebar_label: 'Messages radio'
description: 'Exemple radio_messages.py de la couche steami : envoyer un compteur au bouton A et lire les messages reçus en Bluetooth.'
---

# Exemple radio_messages.py : messages radio

Exemple `radio_messages.py` de la couche `steami` de MicroPython.

**Objectif** : échanger des messages entre deux cartes STeaMi en Bluetooth, sans les appairer.

## Ce qu'on observe

Lancer le programme sur deux cartes ou plus, toutes équipées de la [pile radio Bluetooth](../../../../../preparer/pile-radio/index.md). Au démarrage, chaque carte affiche son nom radio, par exemple `STeaMi-37DE`, et l'invite `A: send`. La console indique aussi le groupe, qui vaut `0` au départ.

[![Un appui sur le bouton A de la première carte écrit Sending ping 1. La seconde carte écrit From 37DE : ('ping', 1).](/img/diagrams/exemple-radio-messages.svg)](pathname:///img/diagrams/exemple-radio-messages.svg)

Appuyer sur **A** sur l'une des cartes. Son compteur augmente et elle envoie la valeur sous le nom `ping`. Sa console écrit par exemple `Sending ping 1`. Sur une autre carte, la console affiche `From 37DE : ('ping', 1)`. L'icône en haut de l'écran indique le départ ou l'arrivée du message.

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/radio_messages.py

```

## Comment ça marche

- `radio.set_group(GROUP)` choisit un groupe de `0` à `255`. Pour vérifier le filtrage, changer `GROUP` sur une carte et observer quelles cartes affichent le message.
- `radio.show_activity(screen)` confie l'icône à la radio. `radio.listen()` lance l'écoute.
- `radio.send_value('ping', count)` envoie le nom et le compteur. Une trame prend environ 0,6 s à émettre. La carte suspend l'écoute pendant l'émission.
- `radio.receive()` lit le prochain message avec son type, son nom éventuel, sa valeur et son identifiant d'émetteur. Le programme vide la file à chaque tour et écrit les messages dans la console.

Le bouton **Arrêter** de la console, ou **Ctrl-C**, interrompt le programme. Le bloc `finally` appelle `radio.end()` pour arrêter l'écoute.

## En Arduino

Le croquis [RadioMessages](../../../../../arduino/reference/exemples/steami-board/carte/radio-messages.md) échange les mêmes messages. Une carte Arduino et une carte MicroPython peuvent donc faire l'essai ensemble si elles ont le même groupe.
