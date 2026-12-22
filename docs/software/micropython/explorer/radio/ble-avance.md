---
title: Bluetooth LE avancé
sidebar_position: 5
description: 'Écoute brute des trames radio, programmation directe avec aioble et asyncio, services GATT, connexions et activités BLE en MicroPython.'
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore aioble rssi asyncio NimBLE activites xiaomi -->

# Bluetooth LE avancé

Pour aller au-delà des fonctions de `steami.Radio`, le firmware embarque la pile Bluetooth NimBLE de MicroPython ([`mpconfigboard.mk`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.mk)) et deux bibliothèques déjà installées ([`manifest.py`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/manifest.py)) :

- [`aioble`](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), qui simplifie le Bluetooth avec `asyncio` : recherche d'appareils, annonces personnalisées, services GATT et connexions ;
- `asyncio`, pour faire tourner plusieurs tâches en parallèle (mesurer et annoncer, par exemple).

Le module de bas niveau [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html) reste aussi disponible pour ce qu'`aioble` ne propose pas.

<TOCInline toc={toc} />

## Écoute brute des trames radio {#ecoute-brute-des-trames-radio}

La classe `steami.Radio` propose un mode d'écoute brute pour inspecter les trames des [messages radio](./messages-radio.md) de **tous les groupes** sans rien émettre. C'est ce mode qu'utilise la sonde de l'[écouteur radio](./ecouteur-radio.md).

| Méthode           | Ce qu'elle fait                                                                                                                                                                                                                                                                   |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sniff(on=True)`  | Passe en écoute continue de toutes les trames dont la donnée fabricant commence par le marqueur `0x03`, tous groupes confondus. Tant que `sniff` est actif, la carte n'émet rien (`advertise()`, `send()` et `send_value()` ne font rien). `sniff(False)` revient au mode normal. |
| `receive_frame()` | Renvoie la plus ancienne trame brute entendue sous forme de couple `(donnees, rssi)`, ou `None`. File de 16 trames sans dédoublonnage ; au-delà, la plus ancienne est perdue.                                                                                                     |

Le programme de sonde complet est dans <LienSample id="kit-cyber/ecouteur" /> :

```python file=.external/micropython-steami-sample/examples/kit-cyber/ecouteur/main.py

```

## Chercher les appareils voisins avec `aioble` {#chercher-les-appareils-voisins-avec-aioble}

Contrairement à `radio.scan()` (qui garde 16 appareils), `aioble.scan()` permet une recherche active sur tous les appareils voisins en récupérant à la fois leur adresse, leur nom et leur RSSI :

```python file=.external/micropython-steami-sample/examples/communication/ble-voisins/main.py

```

**Dossier** : <LienSample id="communication/ble-voisins" />.

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ».

## Aller plus loin {#aller-plus-loin}

Les exemples Bluetooth, dont <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ble/examples`}>deux sont dans la bibliothèque</a>, sont les équivalents des [exemples BLE en Arduino](/docs/software/arduino/reference/exemples/ble) : mêmes noms annoncés, même format de données, mêmes coordonnées des balises. Ils tournent sur les trois releases et utilisent `aioble` ; sans la [pile radio](./index.md#la-pile-radio), ceux de la bibliothèque s'arrêtent sur le message `BLE init failed!`.

- [`beacon.py`](/docs/software/micropython/reference/exemples/ble#blebeacon) : balise qui annonce son nom, `STeaMi-Beacon` par défaut, et la température de la carte, lue par `steami.Temperature` ([BleBeacon](/docs/software/arduino/reference/exemples/ble#blebeacon) en Arduino) ;
- [`rssi_proximity.py`](/docs/software/micropython/reference/exemples/ble#blerssiproximity) : cherche `STeaMi-Beacon` et affiche dans la console une jauge de proximité, de 0 % à −90 dBm à 100 % à −30 dBm ([BleRssiProximity](/docs/software/arduino/reference/exemples/ble#blerssiproximity)) ;
- [`hot_cold.py`](/docs/software/micropython/reference/exemples/ble#blehotcold) : chasse au trésor entre deux cartes, avec buzzer qui bipe plus vite et plus aigu à l'approche du trésor ([BleHotCold](/docs/software/arduino/reference/exemples/ble#blehotcold)) ;
- [`rssi_mapper.py`](/docs/software/micropython/reference/exemples/ble#blerssimapper) : relève le RSSI des balises `Beacon_M1` à `Beacon_M3` dans un fichier CSV du disque USB ([BleRssiMapper](/docs/software/arduino/reference/exemples/ble#blerssimapper)) ;
- [`trilateration.py`](/docs/software/micropython/reference/exemples/ble#bletrilateration) et [`indoor_map.py`](/docs/software/micropython/reference/exemples/ble#bleindoormap) : estime la position de la carte dans une pièce et la dessine sur l'écran ([BleTrilateration](/docs/software/arduino/reference/exemples/ble#bletrilateration)).

Les quatre derniers font partie des [activités Bluetooth](/docs/software/micropython/explorer/radio/programmes), qui se pilotent au D-PAD. Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/README.md`}>README du dossier</a> détaille `beacon.py` et `rssi_proximity.py`, en anglais.

Exemples à essayer sur la carte : [Exemples BLE](/docs/software/micropython/reference/exemples/ble).

Le dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) rassemble aussi d'autres programmes `aioble` écrits pour la STeaMi :

- <LienSample id="activites/ble-beacon" /> : balise qui diffuse son nom et la température dans ses annonces, sans connexion ;
- <LienSample id="activites/ble-rssi-proximity" /> et <LienSample id="activites/ble-hot-cold" /> : estimer la distance entre deux cartes par la force du signal ;
- <LienSample id="ble/reference-xiaomi" /> : comparer la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces ([ReferenceXiaomi](/docs/software/arduino/reference/exemples/ble#referencexiaomi) en Arduino) ;
- <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" /> : deux cartes qui échangent des données par une connexion GATT, l'une centrale, l'autre périphérique.

Les [exemples d'aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble/examples) montrent aussi le côté central : se connecter à un appareil et lire ses caractéristiques.

## Voir aussi

- La même page [en Arduino](/docs/software/arduino/explorer/radio/ble-avance) et [en Blocs](/docs/software/blocs/explorer/radio/ble-avance).
