---
title: Bluetooth Low Energy
sidebar_position: 1
description: "Le Bluetooth Low Energy de la carte STeaMi en MicroPython : pile radio, échanges entre cartes, recherche d'appareils voisins et publication d'une mesure."
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore aioble rssi asyncio NimBLE rfcore activites xiaomi -->

<TOCInline toc={toc} />

Le firmware embarque le Bluetooth de MicroPython, avec la pile NimBLE ([`mpconfigboard.mk`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.mk)), et deux bibliothèques déjà installées ([`manifest.py`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/manifest.py)) :

- [`aioble`](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), qui simplifie le Bluetooth avec `asyncio` : recherche d'appareils, annonces, services GATT, connexions. Les programmes de cette page l'utilisent, sauf ceux de `steami.Radio` ;
- `asyncio`, pour faire tourner plusieurs tâches à la fois (mesurer et annoncer, par exemple).

Le module de bas niveau [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html) reste disponible pour ce qu'`aioble` ne propose pas.

Pour échanger un nom et une valeur entre cartes, sans connexion, la bibliothèque STeaMi a aussi la classe `steami.Radio` : voir [Bluetooth entre cartes](#bluetooth-entre-cartes).

## La pile radio

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, l'activation du Bluetooth échoue. Installer la pile **BLE HCI Layer** et vérifier la version installée avec `stm.rfcore_fw_version(1)` : voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio). Changer de firmware MicroPython ou [installer MicroPython depuis le wiki](/docs/software/micropython/premier-essai#3-installer-micropython-si-la-carte-le-demande) n'efface pas la pile radio.

## Bluetooth entre cartes {#bluetooth-entre-cartes}

Une carte **annonce** : elle diffuse sans arrêt son nom et une valeur, un nombre entier ou un court texte. Les autres cartes **écoutent** : chacune retient la dernière annonce de chaque appareil entendu, avec la force de son signal. Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle. La classe `steami.Radio` de la bibliothèque STeaMi s'en charge, sur les trois releases, sans `asyncio`. Elle est déjà dans le firmware (v0.64.0 ou plus récent) : `from steami import Radio` suffit.

Ce fragment annonce un nombre et lit celui d'une autre carte :

```python norun
from time import sleep_ms

from steami import Radio

radio = Radio()
radio.listen()                          # écoute en fond
while True:
    radio.advertise(value=42)           # le nom de la carte et 42
    print(radio.value('STeaMi-37DE'))   # nom d'une autre carte : 42, un texte ou None
    sleep_ms(1000)
```

La radio tourne en fond : un `sleep_ms()` ne l'empêche ni d'annoncer ni d'écouter.

| Méthode                                            | Ce qu'elle fait                                                                                                                                                                                                                                             |
| -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`                                          | Démarre la radio et renvoie `True` si elle tourne. Facultatif : les autres méthodes l'appellent au premier usage. Sans [pile radio](#la-pile-radio), renvoie `False` et la console écrit un message `E10` ; les autres méthodes ne font alors rien.         |
| `name()`                                           | Le nom de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce, par exemple `STeaMi-37DE`. Il reste le même d'un démarrage à l'autre, et c'est le même nom qu'en Arduino sur la même carte.                                         |
| `advertise(value=v)`, `advertise(value=v, size=1)` | Annonce `name()` et un nombre entier jusqu'à `stop_advertising()`, sans bloquer le programme : de -32768 à 32767 (2 octets, par défaut) ou de -128 à 127 (1 octet). Un nombre à virgule est arrondi par `round()`. Rappeler `advertise()` change la valeur. |
| `advertise(nom, v)`, `advertise(nom, v, size=1)`   | La même chose sous un autre nom.                                                                                                                                                                                                                            |
| `advertise(nom, texte)`                            | Un nom et un texte en UTF-8, accents compris : 26 octets moins la longueur du nom, soit 15 octets avec `name()`. Pour le nom de la carte : `advertise(value='été')`.                                                                                        |
| `advertise()`, `advertise(nom)`                    | Le nom seul, sans valeur.                                                                                                                                                                                                                                   |
| `set_interval(ms)`                                 | Temps entre deux annonces, 20 ms au moins (100 ms au départ).                                                                                                                                                                                               |
| `stop_advertising()`                               | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                                                                       |
| `listen()`, `listen(False)`                        | Écoute en fond les annonces des autres appareils, ou arrête l'écoute.                                                                                                                                                                                       |
| `received(nom)`                                    | `True` si une annonce de cet appareil est arrivée depuis l'appel précédent, comme `was_pressed()` pour un bouton.                                                                                                                                           |
| `value(nom)`                                       | La valeur de sa dernière annonce : un nombre, un texte, ou `None` (annonce sans valeur, appareil inconnu ou muet).                                                                                                                                          |
| `rssi(nom)`                                        | La force du signal de sa dernière annonce en dBm, ou `None` s'il est muet.                                                                                                                                                                                  |
| `devices(debut)`                                   | La liste des noms des appareils entendus qui commencent par `debut` (`''` : tous), du signal le plus fort au plus faible. Un appareil sans nom y figure par son adresse ; la carte elle-même n'y est jamais.                                                |
| `scan(ms)`                                         | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée et renvoie le nombre d'appareils entendus. C'est la seule méthode qui bloque le programme.                                                                                          |
| `set_max_age(ms)`                                  | Change le délai d'oubli d'un appareil muet (3000 ms au départ).                                                                                                                                                                                             |
| `end()`                                            | Arrête l'annonce et l'écoute, oublie les appareils entendus et rend la main sur le Bluetooth.                                                                                                                                                               |

Une valeur trop grande, un texte trop long ou un intervalle trop court lèvent `ValueError`.

### L'exemple radio.py {#exemple-radio}

Le programme <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> de la bibliothèque annonce un compteur qui augmente chaque seconde et écrit dans la console les cartes STeaMi entendues, avec leur compteur et la force de leur signal. Le lancer sur deux cartes ou plus.

### Avec Arduino et les blocs {#radio-arduino-blocs}

`steami.Radio` envoie les mêmes annonces que la classe [`SteamiRadio`](/docs/software/arduino/communication/bluetooth#bluetooth-entre-cartes) d'Arduino et que les [blocs Radio](/docs/software/blocs/communication/bluetooth#bluetooth-entre-cartes), qui l'utilisent : une carte programmée en MicroPython, une carte en Arduino et une carte en blocs s'entendent, dans les deux sens. Une même carte garde aussi le même nom, qu'elle soit programmée en MicroPython ou en Arduino. La [correspondance des méthodes](/docs/software/arduino/communication/bluetooth#steamiradio-micropython-blocs) est sur la page Arduino.

### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio de la carte ne sait pas faire les deux en même temps. `steami.Radio` alterne en fond : elle annonce environ 0,3 s, puis écoute environ 0,3 s, soit à peu près 0,6 s par cycle. Une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `value()` et `rssi()` renvoient alors `None`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **`steami.Radio` ou `aioble`, pas les deux** : `steami.Radio` prend la main sur les événements Bluetooth (`ble.irq`). Un programme utilise l'un ou l'autre, et un seul objet `Radio`.

## Chercher les appareils voisins

Ce programme écoute les annonces Bluetooth pendant 5 secondes, puis affiche chaque appareil trouvé, du plus proche au plus lointain d'après la force du signal (RSSI, en dBm) :

```python file=.external/micropython-steami-sample/examples/communication/ble-voisins/main.py

```

**Dossier** : <LienSample id="communication/ble-voisins" />.

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ».

## Publier une mesure

Ce programme fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (0x181A), dont la caractéristique **Temperature** (0x2A6E) contient la température en centièmes de degré. Une application de test Bluetooth, comme nRF Connect ou LightBlue, s'y connecte et lit la valeur, ou s'y abonne pour la recevoir chaque seconde.

La température vient de `steami.Temperature`, qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même programme tourne donc sur les trois releases.

```python file=.external/micropython-steami-sample/examples/communication/ble-temperature/main.py

```

**Dossier** : <LienSample id="communication/ble-temperature" />.

Le programme tourne jusqu'à l'arrêt (bouton **Arrêter**, ou Ctrl-C dans le REPL). Il ne gère qu'un appareil connecté à la fois : l'annonce reprend après la déconnexion.

## Aller plus loin

Les exemples Bluetooth, dont <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ble/examples`}>deux sont dans la bibliothèque</a>, sont les équivalents des [exemples BLE en Arduino](/docs/software/arduino/exemples/ble) : mêmes noms annoncés, même format de données, mêmes coordonnées des balises. Ils tournent sur les trois releases et utilisent `aioble` ; sans la pile radio, ceux de la bibliothèque s'arrêtent sur le message `BLE init failed!`.

- [`beacon.py`](/docs/software/micropython/exemples/ble#blebeacon) : balise qui annonce son nom, `STeaMi-Beacon` par défaut, et la température de la carte, lue par `steami.Temperature`. Elle sert aux autres exemples ([BleBeacon](/docs/software/arduino/exemples/ble#blebeacon) en Arduino) ;
- [`rssi_proximity.py`](/docs/software/micropython/exemples/ble#blerssiproximity) : cherche `STeaMi-Beacon` et affiche dans la console une jauge de proximité, de 0 % à −90 dBm à 100 % à −30 dBm ([BleRssiProximity](/docs/software/arduino/exemples/ble#blerssiproximity)) ;
- [`hot_cold.py`](/docs/software/micropython/exemples/ble#blehotcold) : chasse au trésor entre deux cartes. UP et DOWN choisissent le rôle de trésor ou de chercheur, dont le buzzer bipe de plus en plus vite et de plus en plus aigu à l'approche du trésor ([BleHotCold](/docs/software/arduino/exemples/ble#blehotcold)) ;
- [`rssi_mapper.py`](/docs/software/micropython/exemples/ble#blerssimapper) : relève le RSSI des balises `Beacon_M1` à `Beacon_M3` en différents points d'une pièce, dans un fichier CSV du disque USB de la carte ([BleRssiMapper](/docs/software/arduino/exemples/ble#blerssimapper)) ;
- [`trilateration.py`](/docs/software/micropython/exemples/ble#bletrilateration) : estime la position de la carte dans la pièce d'après le RSSI des trois balises, et la dessine sur l'écran ([BleTrilateration](/docs/software/arduino/exemples/ble#bletrilateration)) ;
- [`indoor_map.py`](/docs/software/micropython/exemples/ble#bleindoormap) : le plan de la pièce, qui fait partie de la trilatération ([BleIndoorMap](/docs/software/arduino/exemples/ble#bleindoormap)).

Les quatre derniers sont des programmes des [activités Bluetooth](/docs/software/micropython/activites/bluetooth), qui se pilotent au D-PAD : chaque carte choisit son rôle et son nom de balise dans un menu. Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/README.md`}>README du dossier</a> donne le détail de `beacon.py` et de `rssi_proximity.py`, en anglais.

Exemples à essayer sur la carte : [Exemples BLE](/docs/software/micropython/exemples/ble).

Le dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) rassemble d'autres programmes Bluetooth, écrits pour la STeaMi avec `aioble` :

- <LienSample id="activites/ble-beacon" /> : balise qui diffuse son nom et la température dans ses annonces, sans connexion ;
- <LienSample id="activites/ble-rssi-proximity" /> et <LienSample id="activites/ble-hot-cold" /> : estimer la distance entre deux cartes par la force du signal ;
- <LienSample id="ble/reference-xiaomi" /> : comparer la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces, l'équivalent du croquis Arduino [ReferenceXiaomi](/docs/software/arduino/exemples/ble#referencexiaomi) ;
- <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" /> : deux cartes qui échangent des données par une connexion, l'une centrale, l'autre périphérique.

Les [exemples d'aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble/examples) montrent aussi le côté central : se connecter à un appareil et lire ses caractéristiques.
