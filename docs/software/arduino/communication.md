---
title: Communication
sidebar_label: Communication
sidebar_position: 8
---

import TOCInline from '@theme/TOCInline';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore STEMMA Qwiic LPUART USART SparkFun Adafruit Jacdac jacdac voisins Uart rssi -->

# Communication : Bluetooth, I2C, SPI et UART

Cette page présente les liaisons de la carte STeaMi en Arduino : le Bluetooth Low Energy, les bus I2C et SPI, et les liaisons série (UART). Le STM32WB55 est le même sur les trois releases : les noms de bus et de broches de cette page valent pour la V1a, la V1b et la V1c. Seuls changent les composants du bus I2C interne et le type des connecteurs STEMMA/Qwiic, présentés en onglets.

La bibliothèque STeaMi ([arduino-steami-lib](https://github.com/steamicc/arduino-steami-lib)) se charge des bus internes : les classes par fonction (`SteamiTemperature`, `SteamiDistance`…) et l'écran (`SteamiScreen`, `SteamiDisplay`) ouvrent eux-mêmes le bus I2C interne et le bus SPI de l'écran. Les liaisons externes (Bluetooth, I2C des connecteurs STEMMA/Qwiic, SPI et UART) s'utilisent avec les objets standard d'Arduino : `BLE` de la bibliothèque STM32duinoBLE, `Wire`, `SPI` et la classe `Uart` du cœur STM32.

Les croquis de cette page sont complets : les copier dans l'Arduino IDE ou dans un Codespace, téléverser, puis ouvrir le moniteur série à 115200 bauds. Avant de commencer, installer la bibliothèque STeaMi : voir [Avant de commencer](./capteurs#avant-de-commencer) sur la page Capteurs.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Les liaisons de la carte

La variante de la carte dans le cœur STM32 (`variant_STEAM32_WB55RG.h`) place les objets globaux d'Arduino sur les liaisons externes : `Wire` est le bus I2C externe et `SPI` le bus SPI externe. Le bus I2C interne a son propre objet, `Steami.wire()`, fourni par la bibliothèque STeaMi.

| Liaison       | Périphérique du STM32WB55 | Usage                                                 | Broches                        | En Arduino                                     |
| ------------- | ------------------------- | ----------------------------------------------------- | ------------------------------ | ---------------------------------------------- |
| Bluetooth LE  | Radio du second cœur      | Échanges avec un téléphone ou une autre carte         | (aucune)                       | `SteamiRadio`, ou `BLE` (STM32duinoBLE)        |
| I2C interne   | I2C1                      | Capteurs, expandeur, jauge de batterie, pont DAPLink  | SCL PB8, SDA PB9               | `Steami.wire()` (`<SteamiBoard.h>`)            |
| I2C externe   | I2C3                      | Connecteurs STEMMA/Qwiic J3 et J4, broches P19 et P20 | SCL PC0, SDA PC1               | `Wire`                                         |
| SPI interne   | SPI1                      | Écran (réservé)                                       | SCK PA1, MOSI PB5              | `SteamiScreen`, `SteamiDisplay`                |
| SPI externe   | SPI2                      | Connecteur edge, broches P13 à P15 (P16 pour CS)      | SCK PB13, MISO PB14, MOSI PB15 | `SPI`                                          |
| UART Jacdac   | USART1                    | Connecteur Jacdac                                     | TX PB6, RX PB7                 | `Uart jacdac(JACDAC_DATA_RX, JACDAC_DATA_TX);` |
| Console série | LPUART1                   | Moniteur série, `Serial.print()`                      | TX PB11, RX PB10               | `Serial`                                       |

La variante donne aussi un nom à chaque broche de ces bus, à passer à `pinMode()`, `digitalWrite()` ou à un constructeur : `I2C_INT_SCL`, `I2C_INT_SDA`, `I2C_EXT_SCL`, `I2C_EXT_SDA`, `SPI_EXT_SCK`, `SPI_EXT_MISO`, `SPI_EXT_MOSI`, `JACDAC_DATA_TX`, `JACDAC_DATA_RX`, ainsi que `P0` à `P16` pour les broches du [connecteur edge](/docs/hardware/pin-mapping/edge-connector).

Sur le connecteur edge, la broche P19 porte SCL (PC0) et P20 porte SDA (PC1), comme sur le micro:bit : ce sont les broches du bus `Wire`.

## Bluetooth Low Energy

Le Bluetooth Low Energy s'utilise avec la bibliothèque **STM32duinoBLE**, proposée automatiquement à l'installation de STeaMi. Elle déclare l'objet `BLE` : recherche d'appareils, annonces, services GATT, connexions. Il suffit d'inclure `<STM32duinoBLE.h>`.

Deux façons de s'en servir :

- [**Bluetooth entre cartes**](#bluetooth-entre-cartes) : la classe `SteamiRadio` de la bibliothèque STeaMi. La carte annonce un nom et une valeur, et elle écoute les annonces des autres cartes, sans connexion. Quelques lignes suffisent, et les cartes programmées en MicroPython ou en blocs l'entendent.
- **STM32duinoBLE directement**, à partir de [Chercher les appareils voisins](#chercher-les-appareils-voisins) : l'objet `BLE` donne accès à tout le Bluetooth, services standard et connexions compris. `SteamiRadio` s'appuie elle-même sur cet objet.

### La pile radio

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, le Bluetooth ne démarre pas : `BLE.begin()` renvoie `0`. Dans ce cas, vérifier la pile et l'installer au besoin : voir [Pile radio Bluetooth](../pile-radio). Téléverser un croquis n'efface pas la pile radio.

### Bluetooth entre cartes {#bluetooth-entre-cartes}

Une carte **annonce** : elle diffuse sans arrêt son nom et une valeur, un nombre entier ou un court texte. Les autres cartes **écoutent** : chacune retient la dernière annonce de chaque appareil entendu, avec la force de son signal. Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle. La classe `SteamiRadio` de la bibliothèque STeaMi s'en charge, sur les trois releases.

Pour s'en servir :

- installer **STM32duinoBLE** : l'Arduino IDE propose de l'installer avec la bibliothèque STeaMi ; sinon, la chercher dans le gestionnaire de bibliothèques. PlatformIO la déclare déjà dans `platformio.ini` ;
- avoir une bibliothèque STeaMi à jour (voir [Bibliothèques STeaMi](./installation)) : une compilation qui s'arrête sur `SteamiRadio.h: No such file or directory` signale une bibliothèque trop ancienne ;
- inclure `<SteamiRadio.h>`, en plus de `<STeaMi.h>`. `STeaMi.h` ne l'inclut pas : STM32duinoBLE ajoute environ 40 Ko de flash à chaque croquis qui l'inclut, même sans s'en servir, et les croquis sans radio s'en passent ainsi.

Ce fragment annonce un nombre et lit celui d'une autre carte :

```cpp norun
#include <STeaMi.h>
#include <SteamiRadio.h>

SteamiRadio radio;
uint32_t dernier = 0;

void setup() {
    Serial.begin(115200);
    radio.listen();                      // écoute en fond
}

void loop() {
    radio.update();                      // à chaque tour : la radio alterne et reçoit ici
    if (millis() - dernier < 1000) {
        return;                          // attendre avec millis(), pas avec delay()
    }
    dernier = millis();
    radio.advertise(42);                 // le nom de la carte et 42
    if (radio.hasValue("STeaMi-37DE")) { // nom d'une autre carte
        Serial.println(radio.value("STeaMi-37DE"));
    }
}
```

| Méthode                                               | Ce qu'elle fait                                                                                                                                                                                                                                                                                                                             |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`                                             | Démarre la radio et renvoie `true` si elle tourne. Facultatif : les autres méthodes l'appellent au premier usage. Sans [pile radio](#la-pile-radio), renvoie `false` et la console écrit un message `E10` ; les autres méthodes ne font alors rien.                                                                                         |
| `name()`                                              | Le nom de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce, par exemple `STeaMi-37DE`. Il reste le même d'un démarrage à l'autre, et c'est le même nom qu'en MicroPython sur la même carte.                                                                                                                     |
| `advertise(valeur)`, `advertise(valeur, 1)`           | Annonce `name()` et un nombre entier jusqu'à `stopAdvertising()`, sans bloquer le croquis : de -32768 à 32767 (2 octets, par défaut) ou de -128 à 127 (1 octet). Un nombre à virgule est arrondi à l'entier pair le plus proche en cas d'égalité, comme `round()` en MicroPython : 22.5 donne 22. Rappeler `advertise()` change la valeur.  |
| `advertise(nom, valeur)`, `advertise(nom, valeur, 1)` | La même chose sous un autre nom, de 25 octets au plus.                                                                                                                                                                                                                                                                                      |
| `advertise(nom, texte)`                               | Un nom et un texte en UTF-8, accents compris : 26 octets moins la longueur du nom, soit 15 octets avec `name()`. Pour le nom de la carte : `advertise(radio.name(), "été")`.                                                                                                                                                                |
| `advertise()`, `advertise(nom)`                       | Le nom seul, sans valeur.                                                                                                                                                                                                                                                                                                                   |
| `setInterval(ms)`                                     | Temps entre deux annonces, de 20 à 10240 ms (100 ms au départ).                                                                                                                                                                                                                                                                             |
| `stopAdvertising()`                                   | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                                                                                                                                                       |
| `listen()`, `listen(false)`                           | Écoute en fond les annonces des autres appareils, ou arrête l'écoute.                                                                                                                                                                                                                                                                       |
| `received(nom)`                                       | `true` si une annonce de cet appareil est arrivée depuis l'appel précédent, comme `wasPressed()` pour un bouton.                                                                                                                                                                                                                            |
| `hasValue(nom)`, `value(nom)`                         | Si sa dernière annonce porte un nombre entier, et ce nombre (`0` sinon).                                                                                                                                                                                                                                                                    |
| `hasText(nom)`, `text(nom)`                           | Si sa dernière annonce porte un texte, et ce texte (`""` sinon).                                                                                                                                                                                                                                                                            |
| `heard(nom)`, `rssi(nom)`                             | Si l'appareil a été entendu depuis 3 s, et la force du signal de sa dernière annonce en dBm (`0` s'il est muet).                                                                                                                                                                                                                            |
| `devices(liste, max, debut)`                          | Range dans le tableau `liste` les noms des appareils entendus depuis 3 s qui commencent par `debut` (`""` : tous), du signal le plus fort au plus faible, et renvoie leur nombre. Un appareil sans nom y figure par son adresse ; la carte elle-même n'y est jamais. Un tableau de `SteamiRadio::MAX_DEVICES` (16) chaînes les reçoit tous. |
| `scan(ms)`                                            | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée et renvoie le nombre d'appareils entendus. C'est la seule méthode qui bloque le croquis.                                                                                                                                                                            |
| `setMaxAge(ms)`                                       | Change le délai d'oubli d'un appareil muet (3000 ms au départ).                                                                                                                                                                                                                                                                             |
| `end()`                                               | Arrête l'annonce et l'écoute, et oublie les appareils entendus.                                                                                                                                                                                                                                                                             |
| `update()`                                            | Reçoit les annonces et fait alterner la radio entre annonce et écoute (voir ci-dessous).                                                                                                                                                                                                                                                    |

En C++, une méthode ne peut pas renvoyer « rien » comme le `None` de MicroPython : `hasValue()` et `hasText()` disent ce que porte l'annonce avant de lire `value()` ou `text()`, et `heard()` dit si `rssi()` a un sens. Les méthodes qui échouent, par exemple une valeur trop grande ou un texte trop long, renvoient `false` et ne changent rien à l'annonce en cours.

#### Appeler update() dans loop() {#appeler-update-dans-loop}

La radio de la carte ne sait pas annoncer et écouter en même temps. Quand le croquis fait les deux, `SteamiRadio` alterne : elle annonce environ 0,3 s, puis écoute environ 0,3 s, soit à peu près 0,6 s par cycle. Ces changements et la réception des annonces se font dans `update()`. Appeler `radio.update()` à chaque tour de `loop()`, et attendre avec `millis()` plutôt qu'avec un long `delay()` : pendant un `delay(1000)`, la radio ne change pas de phase et n'entend rien. Les méthodes de lecture appellent aussi `update()`, mais un croquis qui ne lit rien pendant un moment a besoin de son propre appel.

#### L'exemple Radio {#exemple-radio}

L'exemple **Radio** de la bibliothèque (**Fichier → Exemples → STeaMi → STEAMI_BOARD → Radio**) annonce un compteur qui augmente chaque seconde et écrit dans le moniteur série les cartes STeaMi entendues, avec leur compteur et la force de leur signal. Le téléverser sur deux cartes ou plus : voir l'exemple [Radio](./exemples/steami-board#radio), avec son bouton **Essayer sur la carte**.

#### Avec MicroPython et les blocs {#steamiradio-micropython-blocs}

`SteamiRadio` envoie les mêmes annonces que la classe `steami.Radio` de MicroPython et que les [blocs Radio](../blocs/communication#bluetooth-entre-cartes) : une carte programmée en Arduino, une carte en MicroPython et une carte en blocs s'entendent, dans les deux sens. L'exemple Radio entend ainsi le programme <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> de la bibliothèque MicroPython, qui fait la même chose. Les nombres de 1 et 2 octets, les textes et le nom seul passent de l'une à l'autre. Une même carte garde aussi le même nom, qu'elle soit programmée en Arduino ou en MicroPython.

| MicroPython (`steami.Radio`)                      | Arduino (`SteamiRadio`)                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| `advertise(value=v)`, `advertise(nom, v, size=1)` | `advertise(v)`, `advertise(nom, v, 1)`                         |
| `set_interval(ms)`, `stop_advertising()`          | `setInterval(ms)`, `stopAdvertising()`                         |
| `value(nom)` : nombre, texte ou `None`            | `hasValue(nom)` et `value(nom)`, `hasText(nom)` et `text(nom)` |
| `rssi(nom)` : `None` si l'appareil est muet       | `heard(nom)` et `rssi(nom)`                                    |
| `devices(debut)` : une liste                      | `devices(liste, max, debut)`                                   |
| `set_max_age(ms)`                                 | `setMaxAge(ms)`                                                |
| la radio tourne en fond                           | `update()` dans `loop()`                                       |

#### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio alterne, environ 0,6 s par cycle. Une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `heard()` et `hasValue()` renvoient alors `false`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Le nom reste, l'adresse change** : l'adresse Bluetooth de la carte change à chaque démarrage, alors que le nom donné par `name()` reste le même. Pour reconnaître une carte, se fier à son nom.
- **`SteamiRadio` ou `BLE`, pas les deux** : `SteamiRadio` prend la main sur l'objet `BLE`. Un croquis utilise l'un ou l'autre, et un seul objet `SteamiRadio`.

### Chercher les appareils voisins

Ce croquis écoute les annonces Bluetooth pendant 5 secondes, puis affiche chaque appareil trouvé, du plus proche au plus lointain d'après la force du signal (RSSI, en dBm). La recherche recommence toutes les 10 secondes. Le croquis existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise `SteamiRadio`, qui fait la recherche et le tri ; la **version complète** écrit la table et le tri avec STM32duinoBLE et montre comment ça marche vraiment.

**Version simplifiée**, avec `SteamiRadio` : `radio.scan(5000)` écoute pendant 5 secondes, puis `radio.devices()` range les appareils du signal le plus fort au plus faible. Un appareil sans nom s'affiche par son adresse au lieu de « ? », et la radio garde 16 appareils au plus, au lieu de 32.

```cpp file=.external/arduino-steami-sample/examples/communication/ble-voisins-radio/ble-voisins-radio.ino

```

<EssayerExemple id="communication/ble-voisins-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/communication/ble-voisins/ble-voisins.ino

```

<EssayerExemple id="communication/ble-voisins" source="sample" />

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ». STM32duinoBLE fait toujours une recherche active : elle demande à chaque appareil sa réponse de scan, qui contient souvent le nom. Sur une V1c, la liste arrive 5 secondes après la ligne `Recherche pendant 5 secondes...`, triée du signal le plus fort au plus faible, avec les noms des appareils qui en annoncent un, puis le nombre d'appareils trouvés ; une nouvelle recherche part toutes les 15 secondes environ (5 s de recherche, puis 10 s d'attente). Le tableau garde les 32 premiers appareils.

### Publier une mesure

Ce croquis fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (0x181A), dont la caractéristique **Temperature** (0x2A6E) contient la température en centièmes de degré. Une application de test Bluetooth, comme nRF Connect ou LightBlue, s'y connecte et lit la valeur, ou s'y abonne pour la recevoir chaque seconde (comportement côté téléphone à confirmer).

La température vient de `SteamiTemperature`, qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même croquis tourne donc sur les trois releases.

```cpp file=.external/arduino-steami-sample/examples/communication/ble-temperature/ble-temperature.ino

```

<EssayerExemple id="communication/ble-temperature" source="sample" />

`BLE.poll()` doit être appelé souvent : `loop()` ne contient donc pas de `delay()`, et la mesure part quand une seconde s'est écoulée, d'après `millis()`. Le croquis ne gère qu'un appareil connecté à la fois : d'après le code de STM32duinoBLE, l'annonce reprend d'elle-même après la déconnexion.

Sur une V1c, le moniteur affiche d'abord `Annonce de STeaMi-temp`, puis, à la première mesure, la ligne `[STeaMi] Board V1c (…)` de la bibliothèque STeaMi, qui reconnaît alors la carte, puis une ligne `Température : … °C` chaque seconde.

### Aller plus loin

Les exemples de la bibliothèque STeaMi sont dans **Fichier → Exemples → STeaMi → BLE** : l'exemple **BleBeacon** diffuse le nom de la carte et sa température (`SteamiTemperature`), sur les trois releases, et **BleRssiProximity** estime la proximité d'une balise par la force du signal. Le jeu du chaud-froid, le relevé du RSSI et la trilatération sont des croquis des [activités Bluetooth](./activites/bluetooth). Le croquis **ReferenceXiaomi** compare la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces.

Exemples à essayer sur la carte : [Exemples BLE](./exemples/ble).

## Bus I2C

La carte a deux bus I2C : le bus interne I2C1, qui relie les composants de la carte, et le bus externe I2C3, pour les modules branchés sur la carte. Le STM32WB55 en est le maître. Le cœur STM32 pilote ces bus avec les périphériques I2C du STM32WB55, à 100 kHz par défaut. Les adresses sont au format 7 bits, celui de `beginTransmission()` et des constructeurs des drivers.

Pour savoir si un composant répond à une adresse, un croquis lui envoie un message vide : `beginTransmission(adresse)`, puis `endTransmission()`, qui renvoie `0` quand le composant a répondu. Les deux croquis suivants passent ainsi en revue les adresses 1 à 126.

### Bus interne (I2C1)

Les capteurs, l'expandeur des boutons, la jauge de batterie et le pont du DAPLink partagent l'I2C1. Les classes de la bibliothèque STeaMi l'ouvrent elles-mêmes, et `Steami.wire()` renvoie ce même bus : un croquis qui crée aussi un driver doit lui passer `Steami.wire()`. Ne jamais créer un second `TwoWire` sur `I2C_INT_SDA` et `I2C_INT_SCL` (voir [Le bus I²C interne](./installation#le-bus-ic-interne)).

Ce croquis affiche la release de la carte, puis les adresses qui répondent sur le bus interne :

```cpp file=.external/arduino-steami-sample/examples/communication/i2c-interne/i2c-interne.ino

```

<EssayerExemple id="communication/i2c-interne" source="sample" />

`Steami.releaseName()` détecte la release en interrogeant les capteurs (ou en lisant la zone de configuration du DAPLink), et affiche d'abord une ligne `[STeaMi] Board …` qui dit comment elle a été trouvée (voir [Reconnaître la carte](./carte#comment-la-carte-est-reconnue)). Sur une V1c, le moniteur affiche toutes les 5 secondes `Carte : V1c`, puis `Adresses : 0x1e 0x20 0x29 0x3b 0x55 0x6b 0x76` (0x55 seulement avec la batterie branchée). Les adresses attendues dépendent de la release :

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

La page [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus#adresses-i2c) détaille ces composants. Ne rien écrire à l'adresse 0x3b sans passer par les drivers `SteamiDaplinkBridge`, `SteamiDaplinkFlash` ou `SteamiConfig` : le pont DAPLink garde la zone de configuration de la carte et le fichier du disque USB **STeaMi**.

### Bus externe (I2C3) : STEMMA QT et Qwiic

L'I2C3 sort sur les deux connecteurs STEMMA/Qwiic J3 et J4, câblés en parallèle, et sur les broches P19 (SCL) et P20 (SDA) du connecteur edge. En Arduino, c'est l'objet `Wire`. Le type des connecteurs dépend de la release :

<ReleaseTabs>
<Release releases="v1a v1b">

Connecteurs JST PH 4 broches au pas de 2 mm : un module STEMMA QT ou Qwiic demande un câble adaptateur JST PH vers JST SH.

</Release>
<Release releases="v1c">

Connecteurs JST SH 4 broches au pas de 1 mm : un câble STEMMA QT ou Qwiic s'y branche directement.

</Release>
</ReleaseTabs>

La carte n'a pas de résistance de tirage (pull-up) sur l'I2C3, et le cœur STM32 n'active pas celles du STM32WB55 : ce sont les modules STEMMA QT et Qwiic qui tirent SDA et SCL au 3V3. Un composant nu, branché sur P19 et P20, demande deux résistances de 4,7 kΩ vers le 3V3. Le brochage des connecteurs est sur la page [STEMMA/Qwiic](/docs/hardware/main-components/connectors/stemma-qwiic).

Ce croquis cherche les modules branchés sur l'I2C3 :

```cpp file=.external/arduino-steami-sample/examples/communication/i2c-externe/i2c-externe.ino

```

<EssayerExemple id="communication/i2c-externe" source="sample" />

Brancher le module avant de lancer le croquis. Sans module, les lignes ne sont tirées nulle part : sur une V1c, le moniteur affiche alors `Modules :` sans aucune adresse, toutes les 2 secondes, et chaque passage en revue dure une dizaine de millisecondes au plus. Avec un module STEMMA QT ou Qwiic branché, son adresse doit apparaître (à confirmer).

Les drivers de la bibliothèque prennent le bus en premier paramètre ([conventions](./conventions#construction-et-initialisation)) : ils marchent aussi sur l'I2C3, avec `Wire` à la place de `Steami.wire()`. Par exemple, un module BME280 STEMMA QT ou Qwiic (Adafruit, SparkFun…), à l'adresse 0x77, se lit avec le driver `SteamiBME280` de la bibliothèque STeaMi :

```cpp file=.external/arduino-steami-sample/examples/communication/bme280-externe/bme280-externe.ino

```

<EssayerExemple id="communication/bme280-externe" source="sample" />

Contrairement à `Steami.wire()`, `Wire` ne démarre pas tout seul : le croquis appelle `Wire.begin()` avant le `begin()` du driver. Sans module, sur une V1c, le croquis écrit `BME280 externe non détecté à l'adresse 0x77` au démarrage, puis `nan °C  nan hPa  nan %` chaque seconde. Lecture avec un module branché : à confirmer.

## Bus SPI

### Bus interne (SPI1) : l'écran

Le SPI1 relie l'écran : SSD1327 sur les V1a et V1b, GC9A01 sur la V1c. `SteamiScreen` et `SteamiDisplay` ouvrent eux-mêmes ce bus, sur les broches `SPI_INT_*`, et choisissent le driver de la release. Ne pas créer de `SPIClass` sur ces broches dans un croquis qui affiche : voir [Écran](./ecran).

### Bus externe (SPI2) : P13 à P16

Le SPI2 sort sur le connecteur edge : P13 (SCK), P14 (MISO) et P15 (MOSI). En Arduino, c'est l'objet `SPI`. Le croquis gère la broche de sélection (CS) avec une broche libre, en général P16, mise à l'état bas pendant chaque échange.

Ce croquis vérifie le bus sans module : relier P14 (MISO) à P15 (MOSI) par un fil, puis le lancer. Chaque octet envoyé revient alors sur MISO :

```cpp file=.external/arduino-steami-sample/examples/communication/spi2/spi2.ino

```

<EssayerExemple id="communication/spi2" source="sample" />

Sans le fil, l’entrée MISO peut recevoir des données parasites. Le retour du texte en boucle reste à vérifier sur la carte. Pour un vrai module, régler la vitesse, l'ordre des bits et le mode de `SPISettings` d'après sa fiche technique, et le relier à P13, P14, P15, P16, au 3V3 et à la masse.

## Liaisons série (UART)

### Connecteur Jacdac (USART1)

Le connecteur Jacdac est relié à l'USART1 du STM32WB55. Le cœur STM32 ne crée pas d'objet pour lui : le croquis le déclare avec la classe `Uart`, sur les broches `JACDAC_DATA_RX` et `JACDAC_DATA_TX`. Le connecteur n'a qu'une ligne de données : d'après le schéma, TX (PB6) et RX (PB7) y sont reliés tous les deux, par des résistances de faible valeur (brochage sur la page [Connecteur Jacdac](/docs/hardware/main-components/connectors/jacdac)). La carte reçoit donc tout ce qu'elle envoie, et l'émission d'un module ne doit pas se superposer à la sienne : c'est une liaison à l'alternat (half-duplex), comme le prévoit Jacdac. Le cœur STM32 n'a pas de pilote pour le protocole Jacdac lui-même.

Ce croquis envoie un texte sur la ligne et le relit, sans rien brancher :

```cpp file=.external/arduino-steami-sample/examples/communication/jacdac/jacdac.ino

```

<EssayerExemple id="communication/jacdac" source="sample" />

Sur une V1c, sans rien brancher, le moniteur affiche `Relu : STeaMi` toutes les 2 secondes : TX et RX sont bien reliés sur la carte. `flush()` attend que le dernier octet soit parti ; les 20 ms suivantes laissent le temps aux octets reçus d'arriver.

### Console série (LPUART1)

Le LPUART1 relie le STM32WB55 au DAPLink, qui le transmet à l'ordinateur par le port série USB. C'est l'objet `Serial` : `Serial.print()`, le moniteur série de l'Arduino IDE et la console de la page **Téléverser** passent par lui. Tous les croquis STeaMi l'ouvrent à 115200 bauds, avec `Serial.begin(115200)` : le moniteur série doit être réglé sur la même vitesse. Ne pas créer un second objet sur ses broches `SERIAL_RX` et `SERIAL_TX`.

## Voir aussi

- La même page [en MicroPython](../micropython/communication) et [en blocs](../blocs/communication).
- [Bluetooth entre cartes en blocs](../blocs/communication#bluetooth-entre-cartes) : les blocs Radio, qui s'entendent avec `SteamiRadio`
- [Pile radio Bluetooth](../pile-radio) : installer et vérifier la pile du second cœur
- [Exemples BLE](./exemples/ble) : les exemples Bluetooth de la bibliothèque STeaMi
- [Connecteurs externes](/docs/hardware/pin-mapping/external-connectors) et [connecteur edge](/docs/hardware/pin-mapping/edge-connector) : brochage complet
- [Capteurs et bus internes](/docs/hardware/pin-mapping/internal-bus) : composants du bus I2C1 et de l'écran
- [Le bus I²C interne](./installation#le-bus-ic-interne) : passer `Steami.wire()` aux drivers et aux bibliothèques tierces
- Documentation Arduino : [`Wire`](https://docs.arduino.cc/language-reference/en/functions/communication/wire/), [`SPI`](https://docs.arduino.cc/language-reference/en/functions/communication/SPI/), [`Serial`](https://docs.arduino.cc/language-reference/en/functions/communication/serial/) ; bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE)
