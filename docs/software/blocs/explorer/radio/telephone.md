---
title: Communiquer avec un téléphone
sidebar_position: 4
description: 'Thermomètre Bluetooth standard et liaison série texte avec un téléphone en blocs sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

# Communiquer avec un téléphone

![Un personnage tient un thermomètre ; la même température s'affiche sur un grand téléphone](/img/software/explorer/radio-telephone-banniere.webp)

Au-delà des échanges entre cartes, deux façons permettent de dialoguer directement avec un téléphone ou une tablette. Toutes deux demandent la [pile radio](./index.md#la-pile-radio).

<Vittascience>

Leurs blocs sont dans **Communication › Bluetooth**.

</Vittascience>

<MakeCode>

MakeCode n'a pas de bloc pour se connecter à un téléphone : les programmes et les blocs de cette page sont ceux de Vittascience. Avec MakeCode, une [balise](./programmes/balise.md) annonce une mesure qu'un téléphone lit sans connexion.

</MakeCode>

<TOCInline toc={toc} />

## Thermomètre Bluetooth {#thermometre-bluetooth}

**[Bluetooth] publier la température … °C** présente la carte comme un thermomètre : elle annonce le service standard Environmental Sensing (`0x181A`), dont la caractéristique Temperature (`0x2A6E`) contient la température en centièmes de degré. Au premier passage, le bloc démarre l'annonce ; aux suivants, il met la valeur à jour. Il se place donc dans une boucle.

<Blocs sample="communication/ble-temperature" alt="Programme en blocs : un bloc Au démarrage vide, puis répéter indéfiniment publier la température du BME280 en °C et attendre 1000 millisecondes" />

La carte s'annonce sous le nom `STeaMi-` suivi de 4 caractères tirés de son adresse, le même que **[Bluetooth] nom par défaut de la carte**.

### Essayer le thermomètre

[![Trois étapes : la carte s'annonce, le téléphone se connecte, puis il lit 2615, soit 26,15 °C](/img/diagrams/radio-telephone.svg)](pathname:///img/diagrams/radio-telephone.svg)

1. Lancer le programme sur une carte. Rien ne s'écrit dans la console : la valeur se lit sur le téléphone.
2. Ouvrir une application de test Bluetooth, par exemple **nRF Connect** ou **LightBlue**.
3. Chercher les appareils et se connecter à `STeaMi-…`.
4. Ouvrir le service **Environmental Sensing**, puis lire la caractéristique **Temperature** : l'application affiche un entier en centièmes de degré, par exemple `2615` pour 26,15 °C. Certaines applications le convertissent d'elles-mêmes en degrés.
5. Poser un doigt sur le capteur de température, puis lire à nouveau : la valeur a augmenté.

### Limites du bloc

- **Un appareil à la fois** : un seul téléphone se connecte. L'annonce reprend après sa déconnexion.
- **Lecture seulement** : le téléphone lit la valeur quand il la demande ; la carte ne la lui envoie pas d'elle-même.
- **La radio pour lui seul** : ni les blocs Radio ni la liaison avec un téléphone dans le même programme.
- **Valeur absente** : une mesure manquante (`nan`, capteur qui ne répond pas) est ignorée et l'ancienne valeur reste.

## Liaison avec un téléphone {#liaison-avec-un-telephone}

**[Bluetooth] envoyer des données** envoie un texte à un téléphone ou un ordinateur connecté à la carte en Bluetooth, comme une liaison série. **[Bluetooth] si message reçu** exécute ses blocs quand un message arrive, rangé dans la variable `bluetoothData`.

<Blocs sample="communication/ble-telephone" alt="Programme en blocs : un bloc Au démarrage vide, puis répéter indéfiniment [Bluetooth] envoyer des données avec la température du BME280" />

Au téléversement, le site envoie aussi le module `stm32_ble_uart`, puis redémarre la carte. Le bloc d'envoi attend une seconde avant chaque message.

### Essayer la liaison

Il faut une carte et un téléphone, avec une application de terminal Bluetooth qui sait se connecter à un service UART Nordic, par exemple **Serial Bluetooth Terminal** ou **nRF Toolbox**.

1. Lancer le programme : la console écrit l'adresse de la carte, par exemple `Adresse MAC : 0203622237de`.
2. Dans l'application, chercher les appareils et se connecter à `WB55-UART`.
3. Lire le terminal du téléphone : une température arrive chaque seconde.
4. Poser un doigt sur le capteur de température : les valeurs suivantes montent.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/explorer/radio/telephone) et [en Arduino](/docs/software/arduino/explorer/radio/telephone).
- [Bluetooth LE avancé](./ble-avance.md) : passer à MicroPython ou Arduino pour les services GATT personnalisés et les connexions entre cartes.
