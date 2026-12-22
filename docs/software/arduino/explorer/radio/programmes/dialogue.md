---
title: Un dialogue entre deux cartes
sidebar_position: 3
description: "Une carte se connecte à l'autre et lit la distance qu'elle mesure."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Un dialogue entre deux cartes

Deux cartes se parlent par une connexion Bluetooth. La première, le **périphérique**, attend et donne la distance qu'elle mesure ; la seconde, le **central**, la cherche, s'y connecte et affiche cette distance. Chacune a son croquis : il faut les deux pour essayer. Le format de l'échange est le GATT, celui des objets connectés en Bluetooth.

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Les identifiants sont ceux du programme MicroPython : service 0x181A (Environmental Sensing), apparence 768 (thermomètre), caractéristique 0x2A6E pour la distance (l'identifiant de la température), et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« Aucun appareil » sans client) ; A et B parcourent cette liste, MENU ne fait rien. Le moniteur série écrit chaque connexion et le nom reçu.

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

## Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` pendant une seconde et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le programme MicroPython périphérique.

**Ce qu'on observe** : A et B choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche. Une carte qui n'accepte pas de connexion, comme une balise, échoue au bout de 5 s (`Délai de connexion écoulé`). Sans carte trouvée, l'écran affiche « Aucun appareil ».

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
