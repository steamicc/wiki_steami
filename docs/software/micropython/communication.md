---
title: Communication
sidebar_label: Communication
sidebar_position: 8
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import micropython from '@site/micropython.json';

<!-- cspell:ignore aioble rssi readfrom baudrate asyncio NimBLE Qwiic STEMMA LPUART USART I2CINT I2CEXT SPIINT SPIEXT rfcore SparkFun Adafruit Jacdac jacdac -->

# Communication : Bluetooth, I2C, SPI et UART

Cette page présente les liaisons de la carte STeaMi en MicroPython : le Bluetooth Low Energy, les bus I2C et SPI, et les liaisons série (UART). Le STM32WB55 est le même sur les trois releases : les noms de bus et de broches de cette page valent pour la V1a, la V1b et la V1c. Seuls changent les composants du bus I2C interne et le type des connecteurs STEMMA/Qwiic, présentés en onglets.

La couche `steami` de la bibliothèque [micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami) se charge des bus internes : les classes par fonction (`Temperature`, `Distance`…) et `steami.Screen` ouvrent elles-mêmes le bus I2C interne et le bus SPI de l'écran. Les liaisons externes (Bluetooth, I2C des connecteurs STEMMA/Qwiic, SPI et UART) n'ont pas de classe `steami` : elles s'utilisent avec les modules standard de MicroPython, `bluetooth`, `aioble` et `machine`.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Les liaisons de la carte

Le firmware MicroPython de la STeaMi (le fork [micropython-steami](https://github.com/steamicc/micropython-steami/tree/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG), branche `stm32-steami-rev1d-final`) nomme chaque bus dans [`mpconfigboard.h`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.h). Un bus s'ouvre par son numéro ou par ce nom : `I2C(3)` et `I2C("I2CEXT")` désignent le même bus.

| Liaison       | Périphérique du STM32WB55 | Usage                                                 | Broches                        | En MicroPython                              |
| ------------- | ------------------------- | ----------------------------------------------------- | ------------------------------ | ------------------------------------------- |
| Bluetooth LE  | Radio du second cœur      | Échanges avec un téléphone ou une autre carte         | (aucune)                       | `steami.Radio`, `bluetooth`, `aioble`       |
| I2C interne   | I2C1                      | Capteurs, expandeur, jauge de batterie, pont DAPLink  | SCL PB8, SDA PB9               | `I2C(1)` ou `I2C("I2CINT")`                 |
| I2C externe   | I2C3                      | Connecteurs STEMMA/Qwiic J3 et J4, broches P19 et P20 | SCL PC0, SDA PC1               | `I2C(3)` ou `I2C("I2CEXT")`                 |
| SPI interne   | SPI1                      | Écran (réservé)                                       | SCK PA1, MOSI PB5              | `SPI(1)` ou `SPI("SPIINT")`                 |
| SPI externe   | SPI2                      | Connecteur edge, broches P13 à P15 (P16 pour CS)      | SCK PB13, MISO PB14, MOSI PB15 | `SPI(2)` ou `SPI("SPIEXT")`                 |
| UART Jacdac   | USART1                    | Connecteur Jacdac                                     | TX PB6, RX PB7                 | `UART(1)` ou `UART("UART2")`                |
| Console série | LPUART1                   | REPL, `print()`, Thonny, `mpremote` (ne pas utiliser) | TX PB11, RX PB10               | `UART(2)`, `UART("UART1")` ou `UART("LP1")` |

:::warning Les noms des UART

Les noms des UART suivent les nets du schéma, pas les périphériques : `UART("UART2")` est l'USART1 du connecteur Jacdac, et `UART("UART1")` le LPUART1 de la console. Le numéro suit l'ordre des périphériques du STM32WB55, qui n'a qu'un USART : `UART(1)` est l'USART1 et `UART(2)` le LPUART1. Pour le connecteur Jacdac, écrire `UART(1)`.

:::

Le [fichier des broches](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/pins.csv) du firmware donne aussi un nom à chaque broche de ces bus, à passer à `Pin()` : `I2C_EXT_SCL`, `I2C_EXT_SDA`, `SPI_EXT_SCK`, `SPI_EXT_MISO`, `SPI_EXT_MOSI`, `JACDAC_DATA_TX`, `JACDAC_DATA_RX`, ainsi que `P0` à `P16` pour les broches du [connecteur edge](/docs/hardware/pin-mapping/edge-connector).

Sur le connecteur edge, la broche P19 porte SCL (PC0) et P20 porte SDA (PC1), comme sur le micro:bit : `Pin("P19")` et `Pin("P20")` désignent ces contacts, et le bus est `I2C(3)` ou `I2C("I2CEXT")`.

## Bluetooth Low Energy

Le firmware embarque le Bluetooth de MicroPython, avec la pile NimBLE ([`mpconfigboard.mk`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/mpconfigboard.mk)), et deux bibliothèques déjà installées ([`manifest.py`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/boards/STEAM32_WB55RG/manifest.py)) :

- [`aioble`](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble), qui simplifie le Bluetooth avec `asyncio` : recherche d'appareils, annonces, services GATT, connexions. Les programmes de cette page l'utilisent, sauf ceux de `steami.Radio` ;
- `asyncio`, pour faire tourner plusieurs tâches à la fois (mesurer et annoncer, par exemple).

Le module de bas niveau [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html) reste disponible pour ce qu'`aioble` ne propose pas.

Pour échanger un nom et une valeur entre cartes, sans connexion, la bibliothèque STeaMi a aussi la classe `steami.Radio` : voir [Bluetooth entre cartes](#bluetooth-entre-cartes).

### La pile radio

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, l'activation du Bluetooth échoue. Installer la pile **BLE HCI Layer** et vérifier la version installée avec `stm.rfcore_fw_version(1)` : voir [Pile radio Bluetooth](../pile-radio). Changer de firmware MicroPython ou [installer MicroPython depuis le wiki](./premier-essai#3-installer-micropython-si-la-carte-le-demande) n'efface pas la pile radio.

### Bluetooth entre cartes {#bluetooth-entre-cartes}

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

#### L'exemple radio.py {#exemple-radio}

Le programme <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> de la bibliothèque annonce un compteur qui augmente chaque seconde et écrit dans la console les cartes STeaMi entendues, avec leur compteur et la force de leur signal. Le lancer sur deux cartes ou plus.

#### Avec Arduino et les blocs {#radio-arduino-blocs}

`steami.Radio` envoie les mêmes annonces que la classe [`SteamiRadio`](../arduino/communication#bluetooth-entre-cartes) d'Arduino et que les [blocs Radio](../blocs/communication#bluetooth-entre-cartes), qui l'utilisent : une carte programmée en MicroPython, une carte en Arduino et une carte en blocs s'entendent, dans les deux sens. Une même carte garde aussi le même nom, qu'elle soit programmée en MicroPython ou en Arduino. La [correspondance des méthodes](../arduino/communication#steamiradio-micropython-blocs) est sur la page Arduino.

#### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio de la carte ne sait pas faire les deux en même temps. `steami.Radio` alterne en fond : elle annonce environ 0,3 s, puis écoute environ 0,3 s, soit à peu près 0,6 s par cycle. Une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `value()` et `rssi()` renvoient alors `None`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **`steami.Radio` ou `aioble`, pas les deux** : `steami.Radio` prend la main sur les événements Bluetooth (`ble.irq`). Un programme utilise l'un ou l'autre, et un seul objet `Radio`.

### Chercher les appareils voisins

Ce programme écoute les annonces Bluetooth pendant 5 secondes, puis affiche chaque appareil trouvé, du plus proche au plus lointain d'après la force du signal (RSSI, en dBm) :

```python file=.external/micropython-steami-sample/examples/communication/ble-voisins/main.py

```

**Dossier** : <LienSample id="communication/ble-voisins" />.

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ».

### Publier une mesure

Ce programme fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (0x181A), dont la caractéristique **Temperature** (0x2A6E) contient la température en centièmes de degré. Une application de test Bluetooth, comme nRF Connect ou LightBlue, s'y connecte et lit la valeur, ou s'y abonne pour la recevoir chaque seconde.

La température vient de `steami.Temperature`, qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même programme tourne donc sur les trois releases.

```python file=.external/micropython-steami-sample/examples/communication/ble-temperature/main.py

```

**Dossier** : <LienSample id="communication/ble-temperature" />.

Le programme tourne jusqu'à l'arrêt (bouton **Arrêter**, ou Ctrl-C dans le REPL). Il ne gère qu'un appareil connecté à la fois : l'annonce reprend après la déconnexion.

### Aller plus loin

Les exemples Bluetooth, dont <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/ble/examples`}>deux sont dans la bibliothèque</a>, sont les équivalents des [exemples BLE en Arduino](../arduino/exemples/ble) : mêmes noms annoncés, même format de données, mêmes coordonnées des balises. Ils tournent sur les trois releases et utilisent `aioble` ; sans la pile radio, ceux de la bibliothèque s'arrêtent sur le message `BLE init failed!`.

- [`beacon.py`](./exemples/ble#blebeacon) : balise qui annonce son nom, `STeaMi-Beacon` par défaut, et la température de la carte, lue par `steami.Temperature`. Elle sert aux autres exemples ([BleBeacon](../arduino/exemples/ble#blebeacon) en Arduino) ;
- [`rssi_proximity.py`](./exemples/ble#blerssiproximity) : cherche `STeaMi-Beacon` et affiche dans la console une jauge de proximité, de 0 % à −90 dBm à 100 % à −30 dBm ([BleRssiProximity](../arduino/exemples/ble#blerssiproximity)) ;
- [`hot_cold.py`](./exemples/ble#blehotcold) : chasse au trésor entre deux cartes. UP et DOWN choisissent le rôle de trésor ou de chercheur, dont le buzzer bipe de plus en plus vite et de plus en plus aigu à l'approche du trésor ([BleHotCold](../arduino/exemples/ble#blehotcold)) ;
- [`rssi_mapper.py`](./exemples/ble#blerssimapper) : relève le RSSI des balises `Beacon_M1` à `Beacon_M3` en différents points d'une pièce, dans un fichier CSV du disque USB de la carte ([BleRssiMapper](../arduino/exemples/ble#blerssimapper)) ;
- [`trilateration.py`](./exemples/ble#bletrilateration) : estime la position de la carte dans la pièce d'après le RSSI des trois balises, et la dessine sur l'écran ([BleTrilateration](../arduino/exemples/ble#bletrilateration)) ;
- [`indoor_map.py`](./exemples/ble#bleindoormap) : le plan de la pièce, qui fait partie de la trilatération ([BleIndoorMap](../arduino/exemples/ble#bleindoormap)).

Les quatre derniers sont des programmes des [activités Bluetooth](./activites/bluetooth), qui se pilotent au D-PAD : chaque carte choisit son rôle et son nom de balise dans un menu. Le <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/ble/README.md`}>README du dossier</a> donne le détail de `beacon.py` et de `rssi_proximity.py`, en anglais.

Exemples à essayer sur la carte : [Exemples BLE](./exemples/ble).

Le dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) rassemble d'autres programmes Bluetooth, écrits pour la STeaMi avec `aioble` :

- <LienSample id="activites/ble-beacon" /> : balise qui diffuse son nom et la température dans ses annonces, sans connexion ;
- <LienSample id="activites/ble-rssi-proximity" /> et <LienSample id="activites/ble-hot-cold" /> : estimer la distance entre deux cartes par la force du signal ;
- <LienSample id="ble/reference-xiaomi" /> : comparer la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces, l'équivalent du croquis Arduino [ReferenceXiaomi](../arduino/exemples/ble#referencexiaomi) ;
- <LienSample id="activites/ble-steami-talk-central" /> et <LienSample id="activites/ble-steami-talk-peripheral" /> : deux cartes qui échangent des données par une connexion, l'une centrale, l'autre périphérique.

Les [exemples d'aioble](https://github.com/micropython/micropython-lib/tree/master/micropython/bluetooth/aioble/examples) montrent aussi le côté central : se connecter à un appareil et lire ses caractéristiques.

## Bus I2C

La carte a deux bus I2C : le bus interne I2C1, qui relie les composants de la carte, et le bus externe I2C3, pour les modules branchés sur la carte. Le STM32WB55 en est le maître. Le firmware n'a pas de pilote I2C matériel pour le STM32WB55 : il pilote ces bus en logiciel, avec `freq=400000` par défaut ([`machine_i2c.c`](https://github.com/steamicc/micropython-steami/blob/stm32-steami-rev1d-final/ports/stm32/machine_i2c.c), voir aussi [les trames du pont DAPLink](../daplink#trames)). Les adresses sont au format 7 bits, celui de `scan()` et `readfrom_mem()`.

### Bus interne (I2C1)

Les capteurs, l'expandeur des boutons, la jauge de batterie et le pont du DAPLink partagent l'I2C1. Les classes de la couche `steami` l'ouvrent elles-mêmes, et `Steami.i2c()` renvoie ce même bus : un programme qui crée aussi un driver doit lui passer `Steami.i2c()`, plutôt qu'un second `I2C("I2CINT")`.

Ce programme affiche la release de la carte, puis les adresses qui répondent sur le bus interne :

```python file=.external/micropython-steami-sample/examples/communication/i2c-interne/main.py

```

**Dossier** : <LienSample id="communication/i2c-interne" />.

`Steami.release_name()` détecte la release en interrogeant les capteurs (ou en lisant la zone de configuration du DAPLink), et affiche d'abord une ligne `[STeaMi] Board …` qui dit comment elle a été trouvée. Les adresses attendues dépendent de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

| Adresse | Composant                             |
| ------- | ------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                 |
| 0x20    | MCP23009E, expandeur (D-PAD)          |
| 0x29    | VL53L1X, distance                     |
| 0x39    | APDS-9960, lumière, couleur et gestes |
| 0x3b    | Pont DAPLink (STM32F103)              |
| 0x55    | BQ27441, jauge (batterie branchée)    |
| 0x5d    | WSEN-PADS, pression                   |
| 0x5f    | WSEN-HIDS, humidité et température    |
| 0x6b    | ISM330DL, accéléromètre et gyroscope  |

Sur la V1a, le pont DAPLink (0x3b) peut ne pas répondre : le bus arrive sur d'autres broches du STM32F103 que celles du firmware DAPLink (voir [Liaisons avec le STM32F103](/docs/hardware/main-components/stm32wb55#liaisons-avec-le-stm32f103)).

</Release>
<Release releases="v1c">

| Adresse | Composant                                 |
| ------- | ----------------------------------------- |
| 0x1e    | LIS2MDL, magnétomètre                     |
| 0x20    | MCP23009E, expandeur (D-PAD)              |
| 0x29    | VL53L1X, distance                         |
| 0x3b    | Pont DAPLink (STM32F103)                  |
| 0x55    | BQ27441, jauge (batterie branchée)        |
| 0x6b    | ISM330DL, accéléromètre et gyroscope      |
| 0x76    | BME280, pression, humidité et température |

</Release>
</ReleaseTabs>

La page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c) détaille ces composants. Ne rien écrire à l'adresse 0x3b sans passer par les drivers `daplink_bridge`, `daplink_flash` ou `steami_config` : le pont DAPLink garde la zone de configuration de la carte et les fichiers du lecteur **STEAMI**.

### Bus externe (I2C3) : STEMMA QT et Qwiic

L'I2C3 sort sur les deux connecteurs STEMMA/Qwiic J3 et J4, câblés en parallèle, et sur les broches P19 (SCL) et P20 (SDA) du connecteur edge. Le type des connecteurs dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Connecteurs JST PH 4 broches au pas de 2 mm : un module STEMMA QT ou Qwiic demande un câble adaptateur JST PH vers JST SH.

</Release>
<Release releases="v1c">

Connecteurs JST SH 4 broches au pas de 1 mm : un câble STEMMA QT ou Qwiic s'y branche directement.

</Release>
</ReleaseTabs>

La carte n'a pas de résistance de tirage (pull-up) sur l'I2C3, et le firmware n'active pas celles du STM32WB55 : ce sont les modules STEMMA QT et Qwiic qui tirent SDA et SCL au 3V3. Un composant nu, branché sur P19 et P20, demande deux résistances de 4,7 kΩ vers le 3V3. Le brochage des connecteurs est sur la page [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic).

Ce programme cherche les modules branchés sur l'I2C3 :

```python file=.external/micropython-steami-sample/examples/communication/i2c-externe/main.py

```

**Dossier** : <LienSample id="communication/i2c-externe" />.

Brancher le module avant de lancer le programme. Sans module, les lignes ne sont tirées nulle part et le résultat n'a pas de sens : une liste vide, ou des adresses qui n'existent pas.

Les drivers de la bibliothèque prennent le bus en premier paramètre ([conventions](./conventions#initialisation)) : ils marchent aussi sur l'I2C3. Par exemple, un module BME280 STEMMA QT ou Qwiic (Adafruit, SparkFun…), à l'adresse 0x77, se lit avec le driver `bme280` du firmware :

```python file=.external/micropython-steami-sample/examples/communication/bme280-externe/main.py

```

**Dossier** : <LienSample id="communication/bme280-externe" />.

## Bus SPI

### Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `steami.Screen` l'ouvre lui-même et choisit le driver de la release. Ne pas créer `SPI(1)` dans un programme qui affiche : voir le driver [`steami_screen`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen).

### Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). Le firmware ne pilote pas la broche de sélection (CS) : le programme la gère avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce programme vérifie le bus sans module : relier P14 (MISO) à P15 (MOSI) par un fil, puis le lancer. Chaque octet envoyé revient alors sur MISO :

```python file=.external/micropython-steami-sample/examples/communication/spi2/main.py

```

**Dossier** : <LienSample id="communication/spi2" />.

Sans le fil, les octets reçus n'ont pas de sens. Pour un vrai module, régler `baudrate`, `polarity` et `phase` d'après sa fiche technique, et le relier à P13, P14, P15, P16, au 3V3 et à la masse.

## Liaisons série (UART)

### Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55, ouvert par `UART(1)`. Il n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac. Le firmware MicroPython n'a pas de pilote pour le protocole Jacdac lui-même.

Ce programme envoie un texte sur la ligne et le relit, sans rien brancher :

```python file=.external/micropython-steami-sample/examples/communication/jacdac/main.py

```

**Dossier** : <LienSample id="communication/jacdac" />.

### Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. Il porte le REPL : `print()`, Thonny, `mpremote` et le bouton **Essayer sur la carte** passent par lui. Ne pas le régler avec `UART(2, …)`, `UART("UART1", …)` ou `UART("LP1", …)` : le firmware ne le protège pas, et un autre réglage coupe la liaison avec l'ordinateur jusqu'au redémarrage de la carte. Pour écrire vers l'ordinateur, utiliser `print()`.

## Voir aussi

- La même page [en Arduino](../arduino/communication) et [en blocs](../blocs/communication).
- [Pile radio Bluetooth](../pile-radio) : installer et vérifier la pile du second cœur
- [Exemples BLE](./exemples/ble) : les exemples Bluetooth de la bibliothèque
- [Connecteurs externes](/docs/hardware/pin-mapping/external-connectors) et [connecteur edge](/docs/hardware/pin-mapping/edge-connector) : brochage complet
- [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus) : composants du bus I2C1 et de l'écran
- [Premier essai pas à pas](./premier-essai) : lancer les programmes de cette page depuis le navigateur
- Documentation MicroPython : [`machine.I2C`](https://docs.micropython.org/en/latest/library/machine.I2C.html), [`machine.SPI`](https://docs.micropython.org/en/latest/library/machine.SPI.html), [`machine.UART`](https://docs.micropython.org/en/latest/library/machine.UART.html), [`bluetooth`](https://docs.micropython.org/en/latest/library/bluetooth.html)
