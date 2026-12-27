---
title: La consommation d'une connexion Bluetooth
sidebar_position: 8
description: 'Deux cartes connectées, chacune mesure.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation d'une connexion Bluetooth

Deux cartes connectées par Bluetooth mesurent chacune leur courant : le périphérique annonce et donne une distance, le central s'y connecte et la lit. Chaque côté a son croquis.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![À gauche, le périphérique mesure une distance et s’annonce. À droite, le central se connecte, écrit son nom, puis lit la distance chaque seconde. Le périphérique mesure son courant pendant l’annonce et pendant l’attente ; le central, pendant la recherche, la connexion et la lecture.](/img/diagrams/parcours-consommation-connexion.svg)

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce toutes les 250 ms avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Un seul central se connecte à la fois.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « Aucun appareil ») et la distance. Le moniteur série donne le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s. A et B changent de ligne dans la liste des clients ; MENU ne fait rien.

Comme dans le programme MicroPython : A ou B sans client, ou un client parti sans donner son nom, ne font rien.

**En MicroPython** : [Consommation d'une connexion BLE, côté périphérique](/docs/software/micropython/parcours/consommation/connexion#battery-ble-talk-peripheral).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-peripheral/battery-ble-talk-peripheral.ino

```

<EssayerExemple id="activites/battery-ble-talk-peripheral" source="sample" />

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle (écoutes de 1 s) les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le programme MicroPython périphérique.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. Le moniteur série donne le courant moyen (une mesure toutes les 0,25 s) pendant chaque écoute, pendant la connexion (5 s) et, connectée, pendant chaque seconde de lecture. La connexion et la découverte des services bloquent le croquis : la série « Connexion » ne lit le courant qu'avant et après elles.

Comme dans le programme MicroPython : le choix du menu reste dans la liste quand elle raccourcit, et une nouvelle série de mesures ne part pas avant la fin de la précédente.

**En MicroPython** : [Consommation d'une connexion BLE, côté central](/docs/software/micropython/parcours/consommation/connexion#battery-ble-talk-central).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-central/battery-ble-talk-central.ino

```

<EssayerExemple id="activites/battery-ble-talk-central" source="sample" />
