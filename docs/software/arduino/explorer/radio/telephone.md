---
title: Communiquer avec un téléphone
sidebar_position: 4
description: 'Publier la température de la carte STeaMi comme thermomètre Bluetooth standard lisible sur un téléphone, en Arduino avec STM32duinoBLE.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Communiquer avec un téléphone

![Un personnage tient un thermomètre ; la même température s'affiche sur un grand téléphone](/img/software/explorer/radio-telephone-banniere.webp)

Au-delà des échanges entre cartes, la STeaMi peut se présenter comme un appareil Bluetooth standard auquel un téléphone ou une tablette se connecte. Elle demande la [pile radio](./index.md#la-pile-radio) et la bibliothèque **STM32duinoBLE**.

<TOCInline toc={toc} />

## Publier une mesure : thermomètre Bluetooth {#thermometre-bluetooth}

Ce croquis fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (`0x181A`), dont la caractéristique **Temperature** (`0x2A6E`) contient la température en centièmes de degré.

La température vient de `SteamiTemperature`, qui choisit automatiquement le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même croquis tourne donc sur les trois releases.

```cpp file=.external/arduino-steami-sample/examples/communication/ble-temperature/ble-temperature.ino

```

<EssayerExemple id="communication/ble-temperature" source="sample" />

### Essayer

[![Trois étapes : la carte s'annonce, le téléphone se connecte, puis il lit 2615, soit 26,15 °C](/img/diagrams/radio-telephone.svg)](pathname:///img/diagrams/radio-telephone.svg)

1. Lancer le croquis sur une carte et ouvrir le moniteur série : il écrit `Annonce de STeaMi-temp`, puis `Température : … °C` chaque seconde. Sur une V1c, la ligne `[STeaMi] Board V1c (…)` de la bibliothèque STeaMi s'intercale à la première mesure.
2. Poser un doigt sur le capteur de température : la valeur monte.
3. Connecter un téléphone (étapes [plus bas](#lire-la-valeur-depuis-un-téléphone)) : le moniteur série écrit `Connexion de` et l'adresse du téléphone.
4. Comparer les deux valeurs : `2615` sur le téléphone vaut 26,15 °C dans le moniteur série. Certaines applications font elles-mêmes la conversion.
5. Se déconnecter dans l'application : le moniteur série écrit `Déconnexion`, et la carte s'annonce à nouveau.

### Comment ça marche

`BLE.poll()` doit être appelé souvent : `loop()` ne contient donc pas de `delay()`, et la mesure part quand une seconde s'est écoulée d'après `millis()`. Le croquis ne gère qu'un appareil connecté à la fois : l'annonce reprend d'elle-même après la déconnexion.

### Lire la valeur depuis un téléphone

1. Ouvrir une application de test Bluetooth, par exemple **nRF Connect** ou **LightBlue**.
2. Chercher les appareils et se connecter à `STeaMi-temp`.
3. Ouvrir le service **Environmental Sensing** (`0x181A`), puis lire la caractéristique **Temperature** (`0x2A6E`), ou s'y abonner pour la recevoir chaque seconde (comportement côté téléphone à confirmer).

## Voir aussi

- La même page [en Blocs](/docs/software/blocs/explorer/radio/telephone) (qui propose aussi une liaison série texte avec un téléphone) et [en MicroPython](/docs/software/micropython/explorer/radio/telephone).
- [Bluetooth LE avancé](./ble-avance.md) : programmation directe avec `STM32duinoBLE`.
