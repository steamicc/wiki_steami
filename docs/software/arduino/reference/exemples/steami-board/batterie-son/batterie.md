---
title: 'Exemple Battery : batterie'
sidebar_position: 1
sidebar_label: 'Batterie'
description: 'Exemple Battery de la bibliothèque STeaMi pour Arduino : lire la charge, la tension, le courant, la santé et le temps restant de la batterie.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Battery : batterie

Exemple **Battery** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire chaque seconde l'état de la batterie (charge, tension, courant, capacité, santé, température et temps restant) d'après la jauge de la carte.

**Matériel** : une batterie branchée sur la carte.

## Ce qu'on observe

La console écrit `Battery gauge: BQ27441`, puis chaque seconde une ligne avec la charge, la tension, le courant, la capacité restante sur la capacité de la batterie pleine, la santé de la batterie, sa température et le temps restant, par exemple `87 %, 3.95 V, 120 mA (charging), 560 / 640 mAh, health 98 %, 24.5 C, -1 min left`. Le courant est positif pendant la charge, avec `(charging)` après lui ; le temps restant vaut alors `-1`.

[![Câble USB branché : le courant est positif, suivi de charging, et le temps restant vaut −1. Câble débranché : le courant est négatif et le temps restant est en minutes. Chaque mesure tient sur une seule ligne, coupée ici en deux.](/img/diagrams/exemple-batterie-arduino.svg)](pathname:///img/diagrams/exemple-batterie-arduino.svg)

Sans batterie, la console écrit `[STeaMi] SteamiBattery: the BQ27441 battery gauge (I2C 0x55) did not answer. Plug in a battery, then reset the board. (E10)`, puis `No battery gauge: no answer`, et plus rien ensuite. Brancher la batterie, puis appuyer sur le bouton Reset.

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Battery/Battery.ino

```

<EssayerExemple id="STEAMI_BOARD/Battery" />

## Comment ça marche

`SteamiBattery` utilise la [jauge BQ27441](/docs/hardware/main-components/power/bq27441), présente sur les trois releases. La jauge est alimentée par la batterie : sans elle, elle ne répond pas. C'est pourquoi la boucle teste `isAvailable()` avant d'écrire : sans jauge, elle n'écrit rien.

La jauge mesure elle-même la tension et le courant de la batterie, et en déduit la charge restante. `percent()` lit cette charge estimée, en % ; `voltage()` la tension, en volts ; `current()` le courant moyen, en milliampères. `isCharging()` refait une lecture du courant et renvoie `true` quand il est positif.

`capacity()` donne la capacité restante, en mAh, et `fullCapacity()` celle de la batterie pleine, telle que la jauge l'a apprise. `health()` compare `fullCapacity()` à la capacité d'une batterie neuve, en %, et `temperature()` donne la température mesurée par la jauge, en degrés Celsius. `minutesLeft()` estime les minutes avant que la batterie soit vide, au courant moyen du moment, et renvoie `-1` quand elle ne se décharge pas : en charge, ou pleine sur l'USB.

Le détail de la classe est dans [Batterie](../../../../explorer/batterie/index.md).

## En MicroPython

Le même exemple s'appelle [Battery](../../../../../micropython/reference/exemples/steami-board/batterie-son/batterie.md) dans la couche `steami` de MicroPython : `Battery` à la place de `SteamiBattery`. Il donne les mêmes informations, mais sur deux lignes par seconde, avec le temps restant écrit en heures et minutes (`not discharging` quand la batterie ne se décharge pas), et le message `E10` cite `Battery`.
