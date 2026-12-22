---
title: Un dialogue entre deux cartes
sidebar_position: 3
description: "Une carte se connecte à l'autre et lit la distance qu'elle mesure."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Un dialogue entre deux cartes

Deux cartes se parlent par une connexion Bluetooth. La première, le **périphérique**, attend et donne la distance qu'elle mesure ; la seconde, le **central**, la cherche, s'y connecte et affiche cette distance. Chacune a son programme : il faut les deux pour essayer. Le format de l'échange est le GATT, celui des objets connectés en Bluetooth.

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Identifiants : service 0x181A (Environmental Sensing), caractéristique 0x2A6E pour la distance (l'identifiant de la température) et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« Aucun appareil » sans client) ; A et B parcourent cette liste.

Un seul central se connecte à la fois : la liste des clients compte au plus un nom, et A et B ne font que changer de ligne dans cette liste ; MENU ne fait rien.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : STeaMi-2C72 en haut, Aucun appareil au centre et 123mm en bas](/img/software/micropython/activites/ble-steami-talk-peripheral-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-37DE en haut, Aucun appareil au centre et 113mm en bas](/img/software/micropython/activites/ble-steami-talk-peripheral-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-talk-peripheral/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-talk-peripheral" />.

**En Arduino** : [Dialogue BLE, côté périphérique](/docs/software/arduino/explorer/radio/programmes/dialogue#ble-steami-talk-peripheral).

## Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A (vers le bas) et B (vers le haut) choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Client-2C72 en haut et Aucun appareil au centre](/img/software/micropython/activites/ble-steami-talk-central-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Client-37DE en haut et Aucun appareil au centre](/img/software/micropython/activites/ble-steami-talk-central-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-talk-central/main.py

```

**Dossier** : <LienSample id="activites/ble-steami-talk-central" />.

**En Arduino** : [Dialogue BLE, côté central](/docs/software/arduino/explorer/radio/programmes/dialogue#ble-steami-talk-central).
