---
title: Communiquer avec un téléphone
sidebar_position: 4
description: 'Publier la température de la carte STeaMi comme thermomètre Bluetooth standard lisible sur un téléphone, en MicroPython.'
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore aioble asyncio -->

# Communiquer avec un téléphone

Au-delà des échanges entre cartes, la STeaMi peut se présenter comme un appareil Bluetooth standard auquel un téléphone ou une tablette se connecte. Elle demande la [pile radio](./index.md#la-pile-radio).

<TOCInline toc={toc} />

## Publier une mesure : thermomètre Bluetooth {#thermometre-bluetooth}

Ce programme fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (`0x181A`), dont la caractéristique **Temperature** (`0x2A6E`) contient la température en centièmes de degré.

La température vient de `steami.Temperature`, qui choisit automatiquement le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même programme tourne donc sur les trois releases.

```python file=.external/micropython-steami-sample/examples/communication/ble-temperature/main.py

```

**Dossier** : <LienSample id="communication/ble-temperature" />.

### Essayer sans téléphone

Le simulateur de STeaMi Python a un téléphone virtuel, qui cherche la carte, s'y connecte et affiche la température. Ni carte, ni pile radio, ni application ne sont nécessaires : voir [Connecter un téléphone](../../outils/steami-python/simulateur/radio-bluetooth.md#connecter-un-téléphone).

### Lire la valeur depuis un téléphone

1. Ouvrir une application de test Bluetooth, par exemple **nRF Connect** ou **LightBlue**.
2. Chercher les appareils et se connecter à `STeaMi-temp`.
3. Ouvrir le service **Environmental Sensing** (`0x181A`), puis lire la caractéristique **Temperature** (`0x2A6E`), ou s'y abonner pour la recevoir chaque seconde.

Le programme tourne jusqu'à l'arrêt (bouton **Arrêter**, ou Ctrl-C dans le REPL). Il ne gère qu'un appareil connecté à la fois : l'annonce reprend automatiquement après la déconnexion.

## Liaison texte avec un téléphone

Pour échanger des lignes de texte avec un téléphone comme sur une liaison série (service UART Nordic `WB55-UART`), l'éditeur Blocs propose les blocs de [liaison avec un téléphone](/docs/software/blocs/communication/radio-bluetooth/telephone#liaison-avec-un-telephone), qui s'appuient sur le module `stm32_ble_uart` (<LienSample id="communication/ble-telephone" />).

En MicroPython, des services personnalisés ou des connexions complètes s'écrivent directement avec `aioble` et `asyncio` : voir [Bluetooth LE avancé](./ble-avance.md).

## Voir aussi

- La même page [en Blocs](/docs/software/blocs/communication/radio-bluetooth/telephone) et [en Arduino](/docs/software/arduino/communication/radio-bluetooth/telephone).
- [Bluetooth LE avancé](./ble-avance.md) : `aioble`, `asyncio`, services GATT et connexions.
