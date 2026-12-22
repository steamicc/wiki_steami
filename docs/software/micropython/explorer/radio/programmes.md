---
title: Programmes Bluetooth
sidebar_position: 6
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore aioble pvvx rssi thermo xiaomi activites activite -->

# Programmes Bluetooth

Ces programmes utilisent le Bluetooth Low Energy avec le module `aioble`, inclus dans le firmware (voir [Radio et Bluetooth](./index.md)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55 : sans elle, l'activation du Bluetooth échoue (voir [La pile radio](./index.md#la-pile-radio) et [Pile radio Bluetooth](../../../preparer/pile-radio.md)). Les exemples Bluetooth de la bibliothèque sont présentés sur la page [Exemples BLE](../../reference/exemples/ble.md), avec la façon de vérifier la pile radio.

Les croquis Arduino construisent leurs annonces octet par octet, comme `aioble` : une carte MicroPython et une carte Arduino se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les activités qui choisissent un mode au D-PAD lisent ses boutons avec le pilote `mcp23009e`. Les textes à l'écran et les messages de la console sont en français.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BALISE BLE », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : BALISE BLE en haut, la température 25.1 en grands chiffres avec C en dessous, puis le nom STeaMi-2C72 de la carte et En annonce en gris](/img/software/micropython/activites/ble-beacon-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 21.2 en grands chiffres avec C en dessous, puis le nom STeaMi-37DE de la carte et Annonce en cours en gris](/img/software/micropython/activites/ble-beacon-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-beacon/main.py

```

**Dossier** : <LienSample id="activites/ble-beacon" />.

**En Arduino** : [Balise BLE](../../../arduino/explorer/radio/programmes.md#ble-beacon).

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en Arduino.

**Ce qu'on observe** : l'écran affiche « CHOIX MODE » pendant le compte à rebours. Le programme ne lit le bouton qu'une fois par seconde, à la fin de chaque pas du compte : le tenir au moins une seconde. La balise affiche « BALISE » ; le scanner affiche « PROXIMITÉ » et une jauge qui monte quand les deux cartes se rapprochent.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 1s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 4s... en gris](/img/software/micropython/activites/ble-rssi-proximity-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-rssi-proximity/main.py

```

**Dossier** : <LienSample id="activites/ble-rssi-proximity" />.

**En Arduino** : [Détecteur de proximité](../../../arduino/explorer/radio/programmes.md#ble-rssi-proximity).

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

**En Arduino** : [Dialogue BLE, côté périphérique](../../../arduino/explorer/radio/programmes.md#ble-steami-talk-peripheral).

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

**En Arduino** : [Dialogue BLE, côté central](../../../arduino/explorer/radio/programmes.md#ble-steami-talk-central).

## Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum et la dernière valeur. Le décodage des trames est dans le module `xiaomi_ble.py` du dossier du programme.

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Recherche... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Un appui fait un seul pas, même tenu.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 19.50 < et > 19.50 pour les températures minimale et maximale, T: 19.50C et 11s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 15.22 < et > 15.22 pour les températures minimale et maximale, T: 15.22C et 6s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-thermometer-scanner/main.py

```

**Dossier** : <LienSample id="activites/ble-thermometer-scanner" />.

**En Arduino** : [Relevé de thermomètres Xiaomi](../../../arduino/explorer/radio/programmes.md#ble-thermometer-scanner).
