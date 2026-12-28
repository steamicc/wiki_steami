---
title: Bluetooth LE avancé
sidebar_position: 5
description: 'Ce que les blocs Bluetooth ne couvrent pas, activités Bluetooth en blocs et passage à MicroPython ou Arduino pour aller plus loin.'
---

<!-- cspell:ignore cybersecurite inovmicro exao labaixbidouille -->

# Bluetooth LE avancé

![Deux personnages à antenne se serrent la main ; l'un ouvre une armoire où sont rangés un thermomètre, une ampoule et une cloche](/img/software/explorer/radio-ble-avance-banniere.webp)

<ChoixEditeur />

<Vittascience>

Les blocs couvrent les [messages radio par groupe](./messages-radio.md), les [annonces continues](./annonces-radio.md), le [thermomètre Bluetooth](./telephone.md#thermometre-bluetooth) et la [liaison série avec un téléphone](./telephone.md#liaison-avec-un-telephone).

</Vittascience>

<MakeCode>

Les blocs couvrent les [messages radio par groupe](./messages-radio.md) et les [annonces continues](./annonces-radio.md). Le [thermomètre Bluetooth et la liaison avec un téléphone](./telephone.md) n'ont pas de bloc : ils se programment avec Vittascience.

</MakeCode>

Pour des usages plus techniques, il faut passer au code texte (le mode code de Vittascience, MicroPython ou Arduino) :

- **Services GATT personnalisés et notifications** (envoi automatique d'une mesure à un téléphone abonné) ;
- **Connexions entre deux cartes** (rôles central et périphérique) ;
- **Écoute brute des trames radio** (`sniff` / `receive_frame`, utilisée par l'[écouteur radio](./ecouteur-radio.md)) ;
- **Recherche active de plus de 16 appareils** (`aioble.scan` en MicroPython, `STM32duinoBLE` en Arduino).

<MakeCode>

Le JavaScript de MakeCode ne suffit pas : il donne accès aux mêmes fonctions de radio que les blocs.

</MakeCode>

## Activités et projets pour aller plus loin {#aller-plus-loin}

- [Programmes Bluetooth en blocs](/docs/software/blocs/explorer/radio/programmes) : balise et détecteur de proximité.
- [À plusieurs cartes](/docs/software/blocs/projets/plusieurs) : des programmes en blocs pour plusieurs cartes.
- [Kit cybersécurité avec la STeaMi](https://wiki.labaixbidouille.com/ressources/inovmicro-exao/c00-kit-cybersecurite) : progression complète en blocs, autour des messages radio, de l'écoute, du chiffrement César et de RSA.
- Les pages jumelles [Bluetooth LE avancé en MicroPython](/docs/software/micropython/explorer/radio/ble-avance) et [en Arduino](/docs/software/arduino/explorer/radio/ble-avance).
- Les [programmes Bluetooth en MicroPython](/docs/software/micropython/explorer/radio/programmes) et [en Arduino](/docs/software/arduino/explorer/radio/programmes).
