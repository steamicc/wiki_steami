---
title: 'Exemple RadioMessages : messages radio'
sidebar_position: 3.5
sidebar_label: 'Messages radio'
description: 'Exemple RadioMessages de la bibliothèque STeaMi pour Arduino : envoyer et recevoir des messages en Bluetooth entre cartes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

# Exemple RadioMessages : messages radio

Exemple **RadioMessages** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : envoyer un compteur au bouton A et observer les messages reçus par Bluetooth sur les autres cartes.

## Ce qu'on observe

Téléverser le croquis sur deux cartes ou plus. Il demande la [pile radio Bluetooth](../../../../../preparer/pile-radio/index.md) sur chaque carte et la bibliothèque **STM32duinoBLE** dans l'IDE Arduino. Au démarrage, l'écran montre le nom radio de la carte, par exemple `STeaMi-37DE`, et l'invite `A: send`. Le moniteur série à 115 200 bauds affiche aussi le numéro du groupe.

[![Un appui sur le bouton A de la première carte écrit Sending ping 1. La seconde carte écrit From 37DE : ping 1.](/img/diagrams/exemple-radio-messages-arduino.svg)](pathname:///img/diagrams/exemple-radio-messages-arduino.svg)

Appuyer sur **A** envoie `ping` avec un compteur qui augmente de 1 à chaque appui. Sur l'autre carte, le moniteur série écrit par exemple `From 37DE : ping 1`. L'écran affiche le dernier message et son émetteur sous le nom de la carte. Une icône indique l'émission ou la réception dans la bande en haut de l'écran.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/RadioMessages/RadioMessages.ino

```

<EssayerExemple id="STEAMI_BOARD/RadioMessages" />

## Comment ça marche

- `radio.setGroup(GROUP)` choisit le groupe, de `0` à `255`. Seules les cartes du même groupe affichent les messages du compteur.
- `radio.showActivity(screen)` active les icônes et `radio.listen()` lance l'écoute. La boucle appelle `radio.update()` à chaque tour.
- `radio.sendValue("ping", count)` envoie le compteur. Une trame prend environ 0,6 s à émettre. La carte suspend l'écoute pendant l'émission.
- La boucle lit les messages disponibles avec `radio.receive(message)`. Elle affiche le détail dans le moniteur série puis redessine l'écran avec le dernier message reçu. Le nom de la carte est centré et les textes restent en dehors de la bande des icônes.

Pour comparer les messages envoyés à chaque appui avec une annonce de compteur continue, essayer aussi [Radio](./radio.md).

## En MicroPython

Le programme [radio_messages.py](../../../../../micropython/reference/exemples/steami-board/carte/radio-messages.md) échange les mêmes messages dans le même groupe. Il affiche les messages reçus dans la console.
