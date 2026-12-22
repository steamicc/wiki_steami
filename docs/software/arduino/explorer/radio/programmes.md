---
title: Programmes Bluetooth
sidebar_position: 6
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activite activites aioble pvvx rssi thermo xiaomi -->

# Programmes Bluetooth

Ces programmes utilisent le Bluetooth Low Energy avec la bibliothèque STM32duinoBLE (voir [Radio et Bluetooth](../radio/index.md)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55. Quand `BLE.begin()` échoue, les croquis le disent sur le moniteur série (`BLE indisponible : vérifier la pile radio de la carte`, ou un message proche selon l'activité) : vérifier la pile et l'installer au besoin, avec le bouton **Vérifier la pile radio** au-dessus du code de la page [Exemples BLE](../../reference/exemples/ble.md) (Chrome ou Edge) ou avec DapLink-EasyFlash (voir [Pile radio Bluetooth](../../../preparer/pile-radio.md)).

Les annonces sont construites octet par octet, comme celles du module `aioble` en MicroPython : une carte Arduino et une carte MicroPython se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les textes à l'écran et les messages du moniteur série sont en français, comme dans les programmes MicroPython.

La balise et le détecteur de proximité existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](./annonces-radio.md#bluetooth-entre-cartes)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. La carte fait la même chose, aux petits écarts près indiqués sous chaque version. Dans les activités à plusieurs cartes, les deux versions envoient les mêmes trames : elles se comprennent entre elles, et avec les programmes MicroPython et en blocs. Sans pile radio, la version simplifiée affiche sur le moniteur série le message `E10` de la bibliothèque, au lieu de `BLE indisponible`.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BALISE BLE », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**En MicroPython** : <LienSample id="activites/ble-beacon" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 27.0 en grands chiffres avec C en dessous, puis le nom STeaMi-FE37 de la carte et Annonce en cours](/img/software/arduino/activites/ble-beacon-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même écran et même température. La trame est celle de `SteamiRadio` et des blocs Bluetooth : le nom, puis la température seule en centièmes de degré, sans drapeaux ni identifiant de fabricant. Le nom `STeaMi-XXXX` vient de l'identifiant de la puce et reste le même d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon-radio/ble-beacon-radio.ino

```

<EssayerExemple id="activites/ble-beacon-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon/ble-beacon.ino

```

<EssayerExemple id="activites/ble-beacon" source="sample" />

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même croquis. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %, de −90 dBm (loin) à −30 dBm (tout près).

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en MicroPython.

**Ce qu'on observe** : l'écran affiche « CHOIX MODE » et « HAUT : BALISE » pendant le compte à rebours. La balise affiche « BALISE » ; le scanner affiche « PROXIMITÉ » et une jauge qui monte quand les deux cartes se rapprochent. Le moniteur série du scanner écrit chaque RSSI et sa moyenne.

**En MicroPython** : <LienSample id="activites/ble-rssi-proximity" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 5s... en bas](/img/software/arduino/activites/ble-rssi-proximity-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même écran et même trame, donc une balise et un scanner de versions différentes se comprennent. Le scanner regarde toutes les 50 ms si une annonce de la balise est arrivée et ne compte que la dernière, au lieu de chaque annonce.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity-radio/ble-rssi-proximity-radio.ino

```

<EssayerExemple id="activites/ble-rssi-proximity-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity/ble-rssi-proximity.ino

```

<EssayerExemple id="activites/ble-rssi-proximity" source="sample" />

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Les identifiants sont ceux du programme MicroPython : service 0x181A (Environmental Sensing), apparence 768 (thermomètre), caractéristique 0x2A6E pour la distance, comme le programme MicroPython, qui passe la distance par l'identifiant de la température, et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« Aucun appareil » sans client) ; A et B parcourent cette liste, MENU ne fait rien. Le moniteur série écrit chaque connexion et le nom reçu.

Comme dans le programme MicroPython : A et B ne font rien sans client, un client parti sans avoir donné son nom ne retire rien de la liste, et la sélection reste dans la liste après une déconnexion.

**En MicroPython** : <LienSample id="activites/ble-steami-talk-peripheral" />.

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

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le programme MicroPython peripheral.

**Ce qu'on observe** : A et B choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche. Une carte qui n'accepte pas de connexion, comme une balise, échoue au bout de 5 s (`Délai de connexion écoulé`). Sans carte trouvée, l'écran affiche « Aucun appareil ».

Comme dans le programme MicroPython : la sélection reste dans la liste quand celle-ci raccourcit.

**En MicroPython** : <LienSample id="activites/ble-steami-talk-central" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Client-95DC en haut et Aucun appareil au centre](/img/software/arduino/activites/ble-steami-talk-central-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-talk-central/ble-steami-talk-central.ino

```

<EssayerExemple id="activites/ble-steami-talk-central" source="sample" />

## Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée : jusqu'à 8 capteurs et 100 mesures chacun. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum, la dernière valeur et le temps écoulé depuis le démarrage. Le décodage des trames est dans les fichiers `xiaomi_ble.h` et `xiaomi_ble.cpp` du [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/v1.11.0/examples/activites/ble-thermometer-scanner).

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Recherche... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Le moniteur série écrit chaque mesure reçue.

Comme dans le programme MicroPython : un appui tenu sur A ou B ne fait pas défiler toutes les 100 ms ; un appui fait un pas.

**En MicroPython** : <LienSample id="activites/ble-thermometer-scanner" />.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 21.08 < et > 21.08 pour les températures minimale et maximale, T: 21.08C et 6s en bas](/img/software/arduino/activites/ble-thermometer-scanner-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-thermometer-scanner/ble-thermometer-scanner.ino

```

<EssayerExemple id="activites/ble-thermometer-scanner" source="sample" />
