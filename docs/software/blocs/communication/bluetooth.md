---
title: Bluetooth Low Energy
sidebar_position: 1
description: "Le Bluetooth avec les blocs de la carte STeaMi : blocs Radio entre cartes, recherche d'appareils voisins et liaison avec un téléphone."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore multicarte -->

<TOCInline toc={toc} />

Les blocs de **Communication › Bluetooth** servent à deux choses différentes :

- [**Bluetooth entre cartes**](#bluetooth-entre-cartes) : les blocs Radio. La carte annonce un nom et une valeur, et elle écoute les annonces des autres cartes, sans connexion. Des cartes s'échangent ainsi des mesures.
- [**Liaison avec un téléphone**](#liaison-avec-un-telephone) : les blocs **[Bluetooth] envoyer des données** et **[Bluetooth] si message reçu**. Un téléphone ou un ordinateur se connecte à la carte et échange des textes avec elle, comme sur une liaison série.

## La pile radio

Le Bluetooth de la carte a besoin de sa pile radio, un programme installé à part dans le second cœur du microcontrôleur. Sans elle, les blocs Bluetooth échouent. Voir [La pile radio](/docs/software/micropython/communication/bluetooth#la-pile-radio) pour la vérifier et l'installer.

## Bluetooth entre cartes {#bluetooth-entre-cartes}

Une carte **annonce** : elle diffuse sans arrêt son nom et une valeur, un nombre entier ou un court texte. Les autres cartes **écoutent** : chacune retient la dernière annonce de chaque appareil entendu, avec la force de son signal. Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle.

| Bloc                                              | Ce qu'il fait                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **annoncer le nom … et la valeur … sur 2 octets** | Diffuse le nom et la valeur jusqu'à l'arrêt de l'annonce, sans bloquer le programme. Le même bloc, plus loin, change la valeur annoncée. Sans nom, la carte annonce son nom Bluetooth ; sans valeur, le nom seul. Un nombre est arrondi à l'entier : de -32768 à 32767 sur 2 octets, de -128 à 127 sur 1 octet. Un texte ignore ce choix et doit rester court : 26 octets moins la longueur du nom. |
| **annoncer toutes les … ms**                      | Règle le temps entre deux annonces : 20 ms au moins, 100 ms au départ.                                                                                                                                                                                                                                                                                                                              |
| **arrêter l'annonce Bluetooth**                   | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                                                                                                                                                                                                               |
| **démarrer l'écoute Bluetooth**                   | Écoute en fond les annonces des autres appareils, sans bloquer le programme. **arrêter** l'arrête.                                                                                                                                                                                                                                                                                                  |
| **nouvelle annonce de … ?**                       | Vrai si une annonce de cet appareil est arrivée depuis la question précédente. L'écoute doit être démarrée.                                                                                                                                                                                                                                                                                         |
| **valeur reçue de …**                             | La valeur de la dernière annonce de cet appareil : un nombre entier ou un texte. `None` s'il n'annonce pas de valeur, ou s'il est muet depuis 3 s.                                                                                                                                                                                                                                                  |
| **force du signal de … (dBm)**                    | La force du signal de sa dernière annonce, en dBm : environ -30 tout près, -100 loin. `None` s'il est muet depuis 3 s.                                                                                                                                                                                                                                                                              |
| **appareils entendus commençant par …**           | La liste des noms des appareils entendus depuis 3 s dont le nom commence par ce texte (texte vide : tous), du signal le plus fort au plus faible. Un appareil sans nom y figure par son adresse ; la carte elle-même n'y est jamais.                                                                                                                                                                |
| **écouter le Bluetooth pendant … ms**             | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée. Le programme attend la fin de l'écoute.                                                                                                                                                                                                                                                                                    |
| **nom Bluetooth de la carte**                     | Le nom que la carte annonce quand l'annonce n'a pas de nom : `STeaMi-` suivi de 4 caractères tirés de son adresse.                                                                                                                                                                                                                                                                                  |

Les blocs Radio demandent le firmware MicroPython que l'éditeur installe (voir [Installation](/docs/software/blocs/installation)). Leurs annonces ont le même format que celles des programmes MicroPython et des croquis Arduino des [activités Bluetooth](/docs/software/blocs/activites/bluetooth) : dans une même activité, des cartes programmées en blocs, en MicroPython et en Arduino s'entendent. En Arduino, c'est la classe [`SteamiRadio`](/docs/software/arduino/communication/bluetooth#bluetooth-entre-cartes) qui envoie ces annonces.

### Chercher les appareils voisins {#chercher-les-appareils-voisins}

Ce programme écoute pendant 5 secondes, puis écrit dans la console chaque appareil entendu, du signal le plus fort au plus faible, avec la force de son signal, et enfin le nombre d'appareils trouvés. Il entend les autres cartes STeaMi, mais aussi les téléphones, les montres et les autres appareils Bluetooth de la salle.

<Blocs sample="communication/ble-voisins" alt="Programme en blocs : au démarrage, écouter le Bluetooth pendant 5000 ms ; appareils reçoit les appareils entendus commençant par un texte vide ; pour chaque élément nom de la liste appareils, écrire dans la console la force du signal de nom, dBm et nom ; enfin écrire dans la console la longueur de appareils suivie de appareils trouvés" />

Un signal proche de -40 dBm signale un appareil tout près ; vers -90 dBm, l'appareil est loin ou derrière un obstacle.

### Essayer sans deuxième carte : le mode multicarte {#essayer-sans-deuxieme-carte}

Dans le [simulateur](/docs/software/blocs/outils/simulateur), une carte simulée entend les cartes STeaMi simulées des autres éditeurs ouverts dans le même navigateur. Le **mode multicarte** s'appuie sur cette propriété pour essayer un échange entre deux cartes sans en avoir deux.

La [page à deux éditeurs](https://vittascience.steami.cc/multi/?iframe1=steami&iframe2=steami&simu=1) place deux éditeurs STeaMi côte à côte, chacun avec son programme et sa carte simulée. Le lien **Un seul éditeur**, en haut de la page, revient à un éditeur seul.

![Page à deux éditeurs : en haut, STeaMi : deux éditeurs et Deux cartes simulées côte à côte, qui se parlent par steami.Radio ; dessous, deux éditeurs STeaMi, chacun avec le bouton Téléverser et une carte STeaMi V1c simulée](/img/software/blocs/multicarte-deux-editeurs.png)

Pour essayer un échange :

1. Ouvrir la page à deux éditeurs.
2. Dans l'éditeur de gauche, assembler le programme de la carte qui annonce (par exemple **annoncer le nom … et la valeur …** avec une mesure, dans une boucle).
3. Dans l'éditeur de droite, assembler le programme de la carte qui écoute (**démarrer l'écoute Bluetooth**, puis **valeur reçue de …** affichée sur l'écran).
4. Lancer les deux simulateurs avec leur bouton vert.

La carte de droite affiche alors les valeurs annoncées par celle de gauche. Le même échange marche entre deux éditeurs STeaMi ouverts dans deux onglets du même navigateur. Chaque éditeur garde son bouton **Téléverser** : une fois les deux programmes au point, chacun s'envoie sur sa propre carte.

Les cartes simulées n'ont pas de distance entre elles : la force du signal y vaut toujours -60 dBm. Les activités qui mesurent une proximité s'essaient donc sur de vraies cartes.

### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio ne sait pas faire les deux en même temps. Quand le programme annonce et écoute, elle alterne d'elle-même, environ 0,6 s par cycle : une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. Sa valeur et la force de son signal valent alors `None`, et il sort de la liste des appareils entendus.
- **Pas de connexion** : les blocs Radio n'ouvrent pas de connexion GATT, et une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Pas avec la liaison téléphone** : les blocs Radio et les blocs de la [liaison avec un téléphone](#liaison-avec-un-telephone) prennent chacun la main sur les événements Bluetooth de la carte. Un même programme utilise les uns ou les autres, pas les deux.

## Liaison avec un téléphone {#liaison-avec-un-telephone}

**[Bluetooth] envoyer des données** envoie un texte à un téléphone ou un ordinateur connecté à la carte en Bluetooth, comme une liaison série. **[Bluetooth] si message reçu** exécute ses blocs quand un message arrive, rangé dans la variable `bluetoothData`.

![Programme en blocs : répéter indéfiniment, [Bluetooth] envoyer des données température (°C)](/img/software/blocs/communication-ble.png)

Au téléversement, le site envoie aussi le module `stm32_ble_uart`, puis redémarre la carte. La console écrit l'adresse de la carte :

```text
Adresse MAC : 0203622237de
```

Le bloc d'envoi attend une seconde avant chaque message. Pour lire les messages, une application de terminal Bluetooth se connecte à la carte depuis un téléphone.

```python norun
import machine
import utime
import bluetooth
from stm32_ble_uart import UART_BLE
from steami import Temperature

ble = bluetooth.BLE()
uart = UART_BLE(ble)
steami_temperature = Temperature()

while True:
  utime.sleep_ms(1000)
  uart.write(str(steami_temperature.read()) + '\n')
```

## Aller plus loin

Les [activités Bluetooth en blocs](/docs/software/blocs/activites/bluetooth) font communiquer plusieurs cartes : balise, détecteur de proximité, réseau de cartes, chaînes capteur, relais et actionneur. Les services standard (comme un thermomètre Bluetooth) et les connexions entre cartes se programment en MicroPython : voir [Aller plus loin](/docs/software/micropython/communication/bluetooth#aller-plus-loin) et les [activités Bluetooth en MicroPython](/docs/software/micropython/activites/bluetooth).
