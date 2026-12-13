---
title: Communiquer avec un téléphone
sidebar_position: 4
description: 'Thermomètre Bluetooth standard et liaison série texte avec un téléphone en blocs sur la carte STeaMi.'
---

import TOCInline from '@theme/TOCInline';

# Communiquer avec un téléphone

Au-delà des échanges entre cartes, les blocs de **Communication › Bluetooth** proposent deux façons de dialoguer directement avec un téléphone ou une tablette. Toutes deux demandent la [pile radio](./index.md#la-pile-radio).

<TOCInline toc={toc} />

## Thermomètre Bluetooth {#thermometre-bluetooth}

**publier la température … comme thermomètre Bluetooth** présente la carte comme un thermomètre : elle annonce le service standard Environmental Sensing (`0x181A`), dont la caractéristique Temperature (`0x2A6E`) contient la température en centièmes de degré. Au premier passage, le bloc démarre l'annonce ; aux suivants, il met la valeur à jour. Il se place donc dans une boucle.

<Blocs sample="communication/ble-temperature" alt="Programme en blocs : un bloc Au démarrage vide, puis répéter indéfiniment publier la température (°C) comme thermomètre Bluetooth et attendre 1000 millisecondes" />

La carte s'annonce sous le nom `STeaMi-` suivi de 4 caractères tirés de son adresse, le même que **nom Bluetooth de la carte**. Pour lire la valeur depuis un téléphone :

1. Ouvrir une application de test Bluetooth, par exemple **nRF Connect** ou **LightBlue**.
2. Chercher les appareils et se connecter à `STeaMi-…`.
3. Ouvrir le service **Environmental Sensing**, puis lire la caractéristique **Temperature**.

L'application affiche un entier en centièmes de degré : `2615` vaut 26,15 °C. Certaines applications le convertissent d'elles-mêmes en degrés.

Limites du bloc :

- **Un appareil à la fois** : un seul téléphone se connecte. L'annonce reprend après sa déconnexion.
- **Lecture seulement** : le téléphone lit la valeur quand il la demande ; la carte ne la lui envoie pas d'elle-même.
- **La radio pour lui seul** : ni les blocs Radio ni la liaison avec un téléphone dans le même programme.
- **Valeur absente** : une mesure manquante (`nan`, capteur qui ne répond pas) est ignorée et l'ancienne valeur reste.

## Liaison avec un téléphone {#liaison-avec-un-telephone}

**[Bluetooth] envoyer des données** envoie un texte à un téléphone ou un ordinateur connecté à la carte en Bluetooth, comme une liaison série. **[Bluetooth] si message reçu** exécute ses blocs quand un message arrive, rangé dans la variable `bluetoothData`.

<Blocs sample="communication/ble-telephone" alt="Programme en blocs : un bloc Au démarrage vide, puis répéter indéfiniment [Bluetooth] envoyer des données avec la température (°C)" />

Au téléversement, le site envoie aussi le module `stm32_ble_uart`, puis redémarre la carte. La console écrit l'adresse de la carte :

```text
Adresse MAC : 0203622237de
```

Le bloc d'envoi attend une seconde avant chaque message. Pour lire les messages, une application de terminal Bluetooth qui sait se connecter à un service UART Nordic (par exemple **Serial Bluetooth Terminal** ou **nRF Toolbox**) se connecte à la carte depuis un téléphone. La carte s'annonce sous le nom `WB55-UART`.

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/communication/radio-bluetooth/telephone) et [en Arduino](/docs/software/arduino/communication/radio-bluetooth/telephone).
- [Bluetooth LE avancé](./ble-avance.md) : passer à MicroPython ou Arduino pour les services GATT personnalisés et les connexions entre cartes.
