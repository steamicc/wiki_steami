---
title: Un dialogue entre deux cartes
sidebar_position: 3
description: "Une carte se connecte à l'autre et lit la distance qu'elle mesure."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Un dialogue entre deux cartes

![Un personnage pose une question par radio ; l'autre mesure la distance d'un mur et lui répond](/img/software/explorer/radio-dialogue-banniere.webp)

Deux cartes se parlent par une connexion Bluetooth. La première, le **périphérique**, attend et donne la distance qu'elle mesure ; la seconde, le **central**, la cherche, s'y connecte et affiche cette distance. Chacune a son croquis : il faut les deux pour essayer. Le format de l'échange est le GATT, celui des objets connectés en Bluetooth.

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Les identifiants sont ceux du programme MicroPython : service 0x181A (Environmental Sensing), apparence 768 (thermomètre), caractéristique 0x2A6E pour la distance (l'identifiant de la température), et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le programme MicroPython central.

A et B parcourent la liste des clients connectés, MENU ne fait rien. Le moniteur série écrit chaque connexion et le nom reçu.

A et B ne font rien sans client, un client parti sans avoir donné son nom ne retire rien de la liste, et la sélection reste dans la liste après une déconnexion.

**En MicroPython** : [Dialogue BLE, côté périphérique](/docs/software/micropython/explorer/radio/programmes/dialogue#ble-steami-talk-peripheral).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-AB75 en haut, Aucun appareil au centre et 105mm en bas](/img/software/arduino/activites/ble-steami-talk-peripheral-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-talk-peripheral/ble-steami-talk-peripheral.ino

```

<EssayerExemple id="activites/ble-steami-talk-peripheral" source="sample" />

### Essayer le périphérique

1. Lancer le croquis sur la première carte : l'écran affiche son nom, « Aucun appareil » et la distance mesurée.
2. Approcher puis éloigner une main du capteur de distance : le nombre change chaque seconde.
3. Laisser cette carte allumée et préparer la deuxième avec le croquis central, ci-dessous.

## Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` pendant une seconde et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le programme MicroPython périphérique.

Une carte qui n'accepte pas de connexion, comme une balise, échoue au bout de 5 s (`Délai de connexion écoulé`).

La sélection reste dans la liste quand celle-ci raccourcit.

**En MicroPython** : [Dialogue BLE, côté central](/docs/software/micropython/explorer/radio/programmes/dialogue#ble-steami-talk-central).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Client-95DC en haut et Aucun appareil au centre](/img/software/arduino/activites/ble-steami-talk-central-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-talk-central/ble-steami-talk-central.ino

```

<EssayerExemple id="activites/ble-steami-talk-central" source="sample" />

### Essayer le dialogue

[![Le périphérique mesure 120 mm ; le central s'y connecte avec MENU, envoie son nom, puis lit et affiche la distance chaque seconde](/img/diagrams/radio-dialogue.svg)](pathname:///img/diagrams/radio-dialogue.svg)

Il faut les deux cartes. Sans périphérique à portée, le central affiche « Aucun appareil ».

1. Lancer le croquis central sur la deuxième carte : l'écran affiche les 4 derniers caractères du nom de chaque carte trouvée.
2. Choisir le périphérique avec les boutons A (vers le bas) et B (vers le haut), puis appuyer sur le bouton MENU : le central affiche le nom du périphérique et sa distance. Sur le périphérique, les 4 derniers caractères du nom du central remplacent « Aucun appareil ».
3. Approcher une main du capteur de distance du périphérique : le nombre change aussi sur le central, une fois par seconde.
4. Appuyer à nouveau sur le bouton MENU du central : il se déconnecte et relance la recherche. Le périphérique affiche à nouveau « Aucun appareil ».
