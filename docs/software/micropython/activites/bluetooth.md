---
title: Bluetooth
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore aioble pvvx rssi thermo xiaomi -->

# Bluetooth

Ces activités utilisent le Bluetooth Low Energy avec le module `aioble`, inclus dans le firmware (voir [Bluetooth Low Energy](../communication#bluetooth-low-energy)). Le Bluetooth demande une pile radio, installée à part sur le second cœur du STM32WB55 : sans elle, l'activation du Bluetooth échoue (voir [La pile radio](../communication#la-pile-radio) et [Pile radio Bluetooth](../../pile-radio)). Les exemples Bluetooth de la bibliothèque sont présentés sur la page [Exemples BLE](../exemples/ble), avec la façon de vérifier la pile radio.

Les croquis Arduino construisent leurs annonces octet par octet, comme `aioble` : une carte MicroPython et une carte Arduino se comprennent dans une même activité. Plusieurs activités se jouent avec la balise `Beacon_M1` : une seule carte balise, lancée par n'importe laquelle de ces activités, sert à toutes. Les activités qui choisissent un mode au D-PAD lisent ses boutons avec le pilote `mcp23009e`. Les textes à l'écran et les messages de la console sont en anglais.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Balise BLE {#ble-beacon}

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BLE BEACON », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**Programme** : [ble/beacon](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/beacon).

**En Arduino** : [Balise BLE](../../arduino/activites/bluetooth#ble-beacon).

## Détecteur de proximité {#ble-rssi-proximity}

Deux cartes avec le même programme. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %.

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une autre activité de cette section, ou d'une carte en Arduino.

**Ce qu'on observe** : l'écran affiche « SELECT MODE » pendant le compte à rebours. Le programme ne lit le bouton qu'une fois par seconde, à la fin de chaque pas du compte : le tenir au moins une seconde. La balise affiche « BEACON » ; le scanner affiche « PROXIMITY » et une jauge qui monte quand les deux cartes se rapprochent.

**Programme** : [ble/rssi_proximity](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/rssi_proximity).

**En Arduino** : [Détecteur de proximité](../../arduino/activites/bluetooth#ble-rssi-proximity).

## Chasse au trésor chaud-froid {#ble-hot-cold}

Deux cartes avec le même programme. UP et DOWN choisissent TREASURE (le trésor) ou SEEKER (le chercheur), RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (SEEKER par défaut). LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- COLD (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- WARM (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- HOT (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BURNING (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis évite de changer de zone sans cesse près d'un seuil. Le buzzer est piloté en PWM par un timer (`pyb.Timer`).

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité.

**Ce qu'on observe** : le trésor affiche « TREASURE » et « Find me! ». Le chercheur affiche « SEEKER », une jauge et un visage, et bipe ; il affiche « SEARCHING... » tant qu'il n'entend pas le trésor.

**Programme** : [ble/hot_cold](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/hot_cold).

**En Arduino** : [Chasse au trésor chaud-froid](../../arduino/activites/bluetooth#ble-hot-cold).

## Relevé du RSSI dans une salle {#ble-room-mapper}

Une carte scanner et deux ou trois cartes balises, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- SCANNER : la carte affiche le RSSI de chaque balise. En se déplaçant dans la salle, RIGHT enregistre un point, LEFT arrête.

Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB **STeaMi** de la carte, avec le pilote `daplink_flash`, au format `point_id,beacon_name,rssi`, une ligne par balise entendue (voir [Le fichier du disque USB](../stockage#le-fichier-du-disque-usb)). Chaque entrée dans le mode SCANNER renomme le fichier, efface son contenu (`clear_flash()`) et écrit la ligne d'en-tête : le relevé précédent est perdu.

**Matériel** : trois ou quatre cartes, V1a, V1b ou V1c. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : le scanner affiche une ligne par balise et le numéro du point. Après LEFT, l'écran confirme l'enregistrement. Pour voir le fichier à jour sur l'ordinateur, débrancher puis rebrancher la carte.

**Programme** : [ble/room_mapper](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/room_mapper).

**En Arduino** : [Relevé du RSSI dans une salle](../../arduino/activites/bluetooth#ble-room-mapper).

## Positionnement par trilatération {#ble-trilateration}

Trois cartes balises fixes et une carte mobile, toutes avec le même programme. UP et DOWN parcourent le menu, RIGHT valide :

- BEACON : choisir `Beacon_M1`, `Beacon_M2` ou `Beacon_M3`, puis la carte s'annonce sous ce nom ;
- MOBILE : la carte écoute les trois balises, moyenne leur RSSI, le convertit en distance, calcule sa position et la dessine sur un plan.

La distance vient d'un modèle de propagation, d = 10 ^ ((RSSI_ref − RSSI) / (10 × n)), où RSSI_ref est le RSSI mesuré à 1 m et n un exposant de propagation. Les valeurs du programme et les positions des balises viennent de la salle où l'exemple a été écrit : les mesurer de nouveau avec la carte mobile elle-même. Un autre récepteur, comme un téléphone, ne donne pas le même RSSI.

**Matériel** : quatre cartes, V1a, V1b ou V1c, et un mètre pour placer les balises. Les balises peuvent aussi venir d'autres activités ou de cartes en Arduino.

**Ce qu'on observe** : la carte mobile affiche les balises, sa position et les distances.

**Programme** : [ble/trilateration](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/trilateration).

**En Arduino** : [Positionnement par trilatération](../../arduino/activites/bluetooth#ble-trilateration).

## Réseau de cartes qui partagent leur distance {#ble-steami-adv}

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des cartes entendues. Elle alterne écoute et annonce non connectable. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste).

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c. Le mode EMIT de la [Démo à menus](./jeux-et-demo#demo) parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. La console suit les distances reçues ; elle les écrit en « cm », alors que la valeur est en mm.

**Programme** : [ble/STeaMi_adv](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_adv).

**En Arduino** : [Réseau de cartes qui partagent leur distance](../../arduino/activites/bluetooth#ble-steami-adv).

## Dialogue BLE, côté périphérique {#ble-steami-talk-peripheral}

La carte, serveur GATT, s'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse et met à disposition la distance mesurée par son capteur, en mm : lecture et notification chaque seconde. Le central qui se connecte écrit son nom (`Client-XXXX`) dans une seconde caractéristique. Identifiants : service 0x181A (Environmental Sensing), caractéristique 0x2A6E pour la distance (l'identifiant de la température) et `12345678-1234-5678-1234-56789abcdef0` pour le nom du client.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté central](#ble-steami-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, la distance et la liste des clients connectés (« No device » sans client) ; A et B parcourent cette liste.

Défauts du programme, corrigés dans le croquis Arduino : A ou B sans client arrêtent le programme sur une division par zéro ; un client parti sans avoir donné son nom retire un autre nom de la liste ; la sélection peut sortir de la liste après une déconnexion.

**Programme** : [ble/STeaMi_talk/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/peripheral).

**En Arduino** : [Dialogue BLE, côté périphérique](../../arduino/activites/bluetooth#ble-steami-talk-peripheral).

## Dialogue BLE, côté central {#ble-steami-talk-central}

La carte, client GATT, cherche les cartes dont le nom commence par `STeaMi` et les liste à l'écran. Connectée, elle écrit son nom `Client-XXXX` chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes, V1a, V1b ou V1c. L'autre carte fait tourner [Dialogue BLE, côté périphérique](#ble-steami-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A et B choisissent une carte de la liste, MENU s'y connecte ; l'écran affiche alors la distance lue, et MENU se déconnecte et relance la recherche.

Défaut du programme, corrigé dans le croquis Arduino : quand la liste raccourcit, la sélection peut pointer hors de la liste et arrêter le programme.

**Programme** : [ble/STeaMi_talk/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/STeaMi_talk/central).

**En Arduino** : [Dialogue BLE, côté central](../../arduino/activites/bluetooth#ble-steami-talk-central).

## Relevé de thermomètres Xiaomi {#ble-thermometer-scanner}

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum et la dernière valeur. Le décodage des trames est dans le module `xiaomi_ble.py` du dossier du programme.

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Scanning ... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Les boutons sont lus toutes les 100 ms, sans détection de front : un appui tenu fait défiler les choix. Le croquis Arduino fait un pas par appui.

**Programme** : [ble/Thermometer_Scanner](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/ble/Thermometer_Scanner).

**En Arduino** : [Relevé de thermomètres Xiaomi](../../arduino/activites/bluetooth#ble-thermometer-scanner).
