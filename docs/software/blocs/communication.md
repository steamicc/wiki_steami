---
title: Communication
sidebar_position: 8
description: Écrire dans la console, tracer un graphique, jouer un son sur l'ordinateur, faire communiquer des cartes en Bluetooth et envoyer des données à un téléphone avec les blocs de la carte STeaMi.
---

import TOCInline from '@theme/TOCInline';

# Communication : console, graphique et Bluetooth

## Les liaisons de la carte

| Liaison                     | Blocs (Communication)           | Page MicroPython                                                          |
| --------------------------- | ------------------------------- | ------------------------------------------------------------------------- |
| Câble USB : console du site | Connexion série                 | [Console série](../micropython/communication#console-série-lpuart1)       |
| Bluetooth entre cartes      | Bluetooth : blocs Radio         | [Bluetooth Low Energy](../micropython/communication#bluetooth-low-energy) |
| Bluetooth avec un téléphone | Bluetooth : envoyer des données | [Bluetooth Low Energy](../micropython/communication#bluetooth-low-energy) |

Les bus I2C et SPI et la liaison Jacdac n'ont pas de bloc : ils se programment en MicroPython.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={3} />

## Bluetooth Low Energy

Les blocs de **Communication › Bluetooth** servent à deux choses différentes :

- [**Bluetooth entre cartes**](#bluetooth-entre-cartes) : les blocs Radio. La carte annonce un nom et une valeur, et elle écoute les annonces des autres cartes, sans connexion. Des cartes s'échangent ainsi des mesures.
- [**Liaison avec un téléphone**](#liaison-avec-un-telephone) : les blocs **[Bluetooth] envoyer des données** et **[Bluetooth] si message reçu**. Un téléphone ou un ordinateur se connecte à la carte et échange des textes avec elle, comme sur une liaison série.

### La pile radio

Le Bluetooth de la carte a besoin de sa pile radio, un programme installé à part dans le second cœur du microcontrôleur. Sans elle, les blocs Bluetooth échouent. Voir [La pile radio](../micropython/communication#la-pile-radio) pour la vérifier et l'installer.

### Bluetooth entre cartes {#bluetooth-entre-cartes}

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

Les blocs Radio demandent le firmware MicroPython que l'éditeur installe (voir [Installation](./installation)). Leurs annonces ont le même format que celles des programmes MicroPython et des croquis Arduino des [activités Bluetooth](./activites/bluetooth) : dans une même activité, des cartes programmées en blocs, en MicroPython et en Arduino s'entendent. En Arduino, c'est la classe [`SteamiRadio`](../arduino/communication#bluetooth-entre-cartes) qui envoie ces annonces.

#### Chercher les appareils voisins {#chercher-les-appareils-voisins}

Ce programme écoute pendant 5 secondes, puis écrit dans la console chaque appareil entendu, du signal le plus fort au plus faible, avec la force de son signal, et enfin le nombre d'appareils trouvés. Il entend les autres cartes STeaMi, mais aussi les téléphones, les montres et les autres appareils Bluetooth de la salle.

<Blocs sample="communication/ble-voisins" alt="Programme en blocs : au démarrage, écouter le Bluetooth pendant 5000 ms ; appareils reçoit les appareils entendus commençant par un texte vide ; pour chaque élément nom de la liste appareils, écrire dans la console la force du signal de nom, dBm et nom ; enfin écrire dans la console la longueur de appareils suivie de appareils trouvés" />

Un signal proche de -40 dBm signale un appareil tout près ; vers -90 dBm, l'appareil est loin ou derrière un obstacle.

#### Essayer sans deuxième carte {#essayer-sans-deuxieme-carte}

Dans le [simulateur](./outils/simulateur), une carte simulée entend les cartes STeaMi simulées des autres onglets du navigateur. Pour essayer un échange entre deux cartes, ouvrir deux éditeurs STeaMi, dans deux onglets, ou côte à côte sur la [page à deux éditeurs](https://vittascience.steami.cc/multi/?iframe1=steami&iframe2=steami&simu=1). Assembler un programme dans chacun, puis lancer les deux simulateurs.

Les cartes simulées n'ont pas de distance entre elles : la force du signal y vaut toujours -60 dBm. Les activités qui mesurent une proximité s'essaient donc sur de vraies cartes.

#### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio ne sait pas faire les deux en même temps. Quand le programme annonce et écoute, elle alterne d'elle-même, environ 0,6 s par cycle : une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. Sa valeur et la force de son signal valent alors `None`, et il sort de la liste des appareils entendus.
- **Pas de connexion** : les blocs Radio n'ouvrent pas de connexion GATT, et une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Pas avec la liaison téléphone** : les blocs Radio et les blocs de la [liaison avec un téléphone](#liaison-avec-un-telephone) prennent chacun la main sur les événements Bluetooth de la carte. Un même programme utilise les uns ou les autres, pas les deux.

### Liaison avec un téléphone {#liaison-avec-un-telephone}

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

### Aller plus loin

Les [activités Bluetooth en blocs](./activites/bluetooth) font communiquer plusieurs cartes : balise, détecteur de proximité, réseau de cartes, chaînes capteur, relais et actionneur. Les services standard (comme un thermomètre Bluetooth) et les connexions entre cartes se programment en MicroPython : voir [Aller plus loin](../micropython/communication#aller-plus-loin) et les [activités Bluetooth en MicroPython](../micropython/activites/bluetooth).

## Bus I2C

La carte a deux bus I2C : le bus interne, qui relie les capteurs, et le bus externe, pour les modules branchés sur la carte. Les blocs des capteurs passent par le bus interne sans qu'il y ait rien à régler. Le bus lui-même n'a pas de bloc : voir [Bus I2C](../micropython/communication#bus-i2c).

## Bus SPI

Le bus SPI interne relie l'écran, que les blocs d'affichage pilotent. Le bus SPI externe, sur les broches P13 à P16, n'a pas de bloc : voir [Bus SPI](../micropython/communication#bus-spi).

## Liaisons série (UART)

### Connecteur Jacdac (USART1)

Le connecteur Jacdac n'a pas de bloc : voir [Connecteur Jacdac (USART1)](../micropython/communication#connecteur-jacdac-usart1).

### Console série (LPUART1)

**écrire dans la console** envoie un texte ou une valeur à l'ordinateur, qui l'affiche dans la console du site, sous l'espace de travail. Le bouton **+** du bloc ajoute des valeurs à la même ligne.

**tracer le graphe** envoie des valeurs nommées que le site dessine en courbes, avec le bouton **Graphique** à droite de la console (voir [Utiliser Vittascience](./outils/#le-graphique)) :

<Blocs sample="communication/console" alt="Programme en blocs : au démarrage, écrire Bonjour ! dans la console ; répéter indéfiniment, tracer le graphe Température avec la valeur température (°C), attendre 1 seconde" />

Dans la console, chaque valeur du graphe passe sous une forme que le site reconnaît :

```text
Bonjour !
@Graph:Température:25.15|
@Graph:Température:25.16|
```

Les blocs **jouer la note … sur l'ordinateur** et **jouer la fréquence … sur l'ordinateur** font sonner l'ordinateur, par le même chemin : la carte écrit `@music:` dans la console, et le site joue le son.

## Voir aussi

- La même page [en MicroPython](../micropython/communication) et [en Arduino](../arduino/communication).
- [Communication en MicroPython](../micropython/communication) : la pile radio, les bus I2C et SPI, les liaisons série.
- [Activités Bluetooth en blocs](./activites/bluetooth) : balise, proximité, réseau de cartes et scénarios à plusieurs cartes.
- [Activités Bluetooth en MicroPython](../micropython/activites/bluetooth).
