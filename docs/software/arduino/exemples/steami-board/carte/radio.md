---
title: "Radio"
sidebar_position: 3
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Radio

<!-- ORIGINE steami-board.md#radio : Radio -->
**Ce qu'on observe** : la console écrit d'abord le nom de la carte, par exemple `This board: STeaMi-37DE`. Chaque seconde, la carte annonce un compteur qui augmente de 1, et la console écrit `Sent 30 - heard 1 board(s)`, puis une ligne par carte STeaMi entendue, du signal le plus fort au plus faible : son nom, son compteur et la force de son signal, par exemple `STeaMi-2C72 21 -48 dBm`. Avec une seule carte, la liste reste vide : téléverser l'exemple sur deux cartes ou plus. Une carte MicroPython qui exécute `radio.py`, l'équivalent de la bibliothèque MicroPython, apparaît aussi dans la liste.

L'exemple demande la [pile radio Bluetooth](../../../../pile-radio.md) et la bibliothèque **STM32duinoBLE**. Sans pile radio, la console écrit `No radio: no answer` après le message `E10` de la bibliothèque, et le programme s'arrête là.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Radio/Radio.ino

```

**Comment ça marche** : `SteamiRadio` annonce le nom de la carte et une valeur, sans connexion, et retient la dernière annonce de chaque carte entendue. Le croquis inclut `<SteamiRadio.h>` en plus de `<STeaMi.h>`.

- `radio.begin()` démarre la radio, et `radio.name()` donne le nom de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce, le même à chaque démarrage et le même qu'en MicroPython.
- `radio.listen()` écoute en fond, et `radio.advertise(counter)` annonce le compteur sur 2 octets.
- `radio.devices(boards, SteamiRadio::MAX_DEVICES, "STeaMi")` range dans `boards` les noms qui commencent par `STeaMi`, entendus depuis 3 s.
- `hasValue()` et `value()` lisent le compteur de chaque carte, `hasText()` et `text()` un texte ; `None` s'affiche quand l'annonce ne porte ni l'un ni l'autre. `heard()` et `rssi()` donnent la force du signal.

La radio ne sait pas annoncer et écouter à la fois : elle alterne, environ 0,6 s par cycle, et un compteur peut arriver avec une seconde de retard. Ce changement se fait dans `radio.update()` : `loop()` l'appelle à chaque tour et attend avec `millis()`, pas avec `delay()`. Voir [Bluetooth entre cartes](../../../communication/bluetooth.md#bluetooth-entre-cartes) pour toutes les méthodes et les limites.

<EssayerExemple id="STEAMI_BOARD/Radio" />
