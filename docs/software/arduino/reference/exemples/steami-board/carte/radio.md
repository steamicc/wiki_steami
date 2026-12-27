---
title: 'Exemple Radio : radio'
sidebar_position: 3
sidebar_label: 'Radio'
description: 'Exemple Radio de la bibliothèque STeaMi pour Arduino : annoncer un compteur en Bluetooth et lister les autres cartes STeaMi entendues, avec la force de leur signal.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Radio : radio

Exemple **Radio** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : annoncer un compteur en Bluetooth, sans connexion, et lister les autres cartes STeaMi à portée avec leur compteur et la force de leur signal.

## Ce qu'on observe

La console écrit d'abord le nom de la carte, par exemple `This board: STeaMi-37DE`. Chaque seconde, la carte annonce un compteur qui augmente de 1, et la console écrit `Sent 30 - heard 1 board(s)`, puis une ligne par carte STeaMi entendue, du signal le plus fort au plus faible : son nom, son compteur et la force de son signal, par exemple `STeaMi-2C72 21 -48 dBm`. Avec une seule carte, la liste reste vide : téléverser l'exemple sur deux cartes ou plus. Une carte MicroPython qui exécute `radio.py`, l'équivalent de la bibliothèque MicroPython, apparaît aussi dans la liste.

[![Avec une seule carte, la liste est vide. Avec une seconde carte, la console écrit son nom, son compteur et la force de son signal.](/img/diagrams/exemple-radio-arduino.svg)](pathname:///img/diagrams/exemple-radio-arduino.svg)

L'exemple demande la [pile radio Bluetooth](../../../../../preparer/pile-radio/index.md) et la bibliothèque **STM32duinoBLE**. Sans pile radio, la console écrit `No radio: no answer` après le message `E10` de la bibliothèque, et le programme s'arrête là.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Radio/Radio.ino

```

<EssayerExemple id="STEAMI_BOARD/Radio" />

## Comment ça marche

`SteamiRadio` annonce le nom de la carte et une valeur, sans connexion, et retient la dernière annonce de chaque carte entendue. Le croquis inclut `<SteamiRadio.h>` en plus de `<STeaMi.h>`.

- `radio.begin()` démarre la radio, et `radio.name()` donne le nom de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce, le même à chaque démarrage et le même qu'en MicroPython.
- `radio.listen()` écoute en fond, et `radio.advertise(counter)` annonce le compteur sur 2 octets.
- `radio.devices(boards, SteamiRadio::MAX_DEVICES, "STeaMi")` range dans `boards` les noms qui commencent par `STeaMi`, entendus depuis 3 s.
- `hasValue()` et `value()` lisent le compteur de chaque carte, `hasText()` et `text()` un texte ; `None` s'affiche quand l'annonce ne porte ni l'un ni l'autre. `heard()` et `rssi()` donnent la force du signal.

La radio ne sait pas annoncer et écouter à la fois : elle alterne, de 0,2 à 0,7 s par cycle, et un compteur peut arriver avec une seconde de retard. Ce changement se fait dans `radio.update()` : `loop()` l'appelle à chaque tour et attend avec `millis()`, pas avec `delay()`. Voir [Annonces et proximité](../../../../explorer/radio/annonces-radio.md#bluetooth-entre-cartes) pour toutes les méthodes et les limites.

## En MicroPython

Cet exemple n'a pas de page jumelle dans la couche `steami` de MicroPython. La classe `Radio` de MicroPython, qui donne le même nom de carte et dont l'exemple `radio.py` apparaît dans la liste de celui-ci, est décrite dans [Radio et Bluetooth](../../../../../micropython/explorer/radio/index.md).
