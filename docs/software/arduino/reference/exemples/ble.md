---
title: Exemples BLE
sidebar_label: BLE (Bluetooth)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore rssi trilaterate pvvx bthome mibeacon humidite Ramenee Ecart xiaomi thermo -->

# Exemples BLE : Bluetooth Low Energy

Avant le premier essai sur une carte neuve, ou si `BLE.begin()` échoue, cliquer sur **Vérifier la pile radio** au-dessus du code : le bouton lit la pile radio de la carte et l'installe si besoin (voir [Depuis le wiki](/docs/software/preparer/pile-radio/bouton-du-wiki)). Ce bouton n'existe qu'avec Chrome ou Edge : avec un autre navigateur, installer la pile avec DapLink-EasyFlash (voir [Installer la pile](/docs/software/preparer/pile-radio/easyflash)).

Le Bluetooth Low Energy (BLE) permet à la carte d'échanger avec d'autres appareils par radio, dans la bande des 2,4 GHz. Les exemples de cette page n'en utilisent que la forme la plus simple, sans connexion : une carte **diffuse des annonces** (_advertising_), de courts paquets radio répétés à intervalle régulier, et une autre carte **les écoute** (_scan_) en mesurant la force du signal reçu, le **RSSI** (_Received Signal Strength Indicator_). Plus les deux cartes sont proches, plus le signal reçu est fort : de ce RSSI, l'exemple récepteur tire une proximité.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La radio est intégrée au microcontrôleur principal, le [STM32WB55](/docs/hardware/main-components/stm32wb55), avec une antenne intégrée au circuit imprimé. Elle est la même sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Aucun exemple ne dépend de la release. **BleBeacon** diffuse la température avec la classe `SteamiTemperature` : celle du BME280 sur une V1c, celle du WSEN-HIDS, sinon du WSEN-PADS, sur une V1a ou une V1b (voir [Pression, humidité et température](../../explorer/environnement/index.md)).

Le STM32WB55 a deux cœurs : le programme Arduino tourne sur le premier, le second fait fonctionner la radio avec son propre firmware, la **pile radio** (_wireless stack_). Les exemples ont donc besoin d'une pile Bluetooth installée sur la carte. Pour les STM32WB, le [README de la bibliothèque STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE#readme) demande le firmware **BLE HCILayer** (fichier `stm32wbxx_BLE_HCILayer_fw.bin`). Il s'installe depuis Chrome ou Edge avec le bouton **Vérifier la pile radio** (voir [Depuis le wiki](/docs/software/preparer/pile-radio/bouton-du-wiki)), ou, avec un autre navigateur, avec DapLink-EasyFlash (voir [Installer la pile](/docs/software/preparer/pile-radio/easyflash)). Sur une V1c où ce firmware était installé (version 1.20.0), `BLE.begin()` a réussi : la console de BleRssiProximity a continué jusqu'à la ligne `Scanning...`. Si `BLE.begin()` échoue, il renvoie `0` : les exemples écrivent alors `BLE init failed!` et s'arrêtent. Sans pile radio, ce message n'arrive pas tout de suite : d'après le code de la bibliothèque, elle attend jusqu'à 10 s la réponse du second cœur avant d'abandonner, et certaines de ses attentes n'ont pas de limite, si bien que la console peut aussi rester muette. Quand, après une dizaine de secondes, la console n'est pas allée jusqu'à cette ligne `Scanning...` ou, pour BleBeacon, jusqu'à `BLE Beacon ready: STeaMi-Beacon`, ou que `BLE init failed!` apparaît, cliquer d'abord sur **Vérifier la pile radio**, au-dessus du code (Chrome ou Edge ; sinon, DapLink-EasyFlash).

Les deux exemples de cette page, **BleBeacon** et **BleRssiProximity**, sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → BLE** de l'Arduino IDE. Ils écrivent leurs messages en anglais. Ils n'utilisent ni l'écran, qui garde l'image laissée par le programme précédent, ni la LED Bluetooth. Ils existent aussi en MicroPython, avec le même nom de balise et le même format d'annonce : voir les [exemples BLE en MicroPython](/docs/software/micropython/reference/exemples/ble). Les croquis qui cherchent une position ou se jouent à plusieurs sont présentés dans [Pour aller plus loin](#pour-aller-plus-loin). La page [Radio et Bluetooth](../../explorer/radio/index.md) présente la radio ; ici, chaque exemple est détaillé.

L'exemple BleRssiProximity demande **deux cartes** : une balise qui émet, et une carte qui écoute. Le récepteur reconnaît la balise à son nom :

| Exemple          | Rôle de la carte | Nom émis ou cherché                    | Cartes en tout                      |
| ---------------- | ---------------- | -------------------------------------- | ----------------------------------- |
| BleBeacon        | balise           | émet `STeaMi-Beacon`, ou le nom choisi | 1 par balise                        |
| BleRssiProximity | récepteur        | cherche `STeaMi-Beacon`                | 2 : une balise BleBeacon + celle-ci |

Le nom émis par BleBeacon est la constante `BEACON_NAME`, en tête du croquis : `STeaMi-Beacon`, celui que cherche BleRssiProximity. Le programme téléversé depuis cette page garde ce nom. D'après le commentaire du croquis, un autre nom doit tenir en 29 caractères au plus : la bibliothèque l'envoie dans la réponse au scan, de 31 octets (voir plus bas), et coupe un nom plus long, que le récepteur ne reconnaîtrait plus.

Dans une salle où plusieurs groupes travaillent en même temps, toutes les balises BleBeacon émettent le même nom, et un récepteur mélange alors leurs signaux dans une seule moyenne. Donner à chaque groupe ses propres noms, à la fois dans la balise (`BEACON_NAME` de BleBeacon, dans un [Codespace](../../outils/codespace/index.md) ou dans l'[Arduino IDE](../../outils/arduino-ide.md)) et dans le récepteur (`BEACON_NAME` de BleRssiProximity), puis recompiler : les programmes téléversés depuis cette page gardent les noms d'origine.

Pour programmer plusieurs cartes depuis cette page, les brancher une par une : brancher la première, cliquer sur **Essayer sur la carte**, puis la débrancher. La page indique que la carte a été débranchée ; brancher la suivante et cliquer de nouveau sur **Essayer sur la carte**. Une carte programmée garde son programme : il suffit ensuite de l'alimenter, par sa batterie ou par un câble USB.

## Le pilote en bref {#le-driver-en-bref}

Pour la radio, les exemples ne passent pas par un driver STeaMi : ils utilisent la bibliothèque **STM32duinoBLE** (`#include <STM32duinoBLE.h>`), l'adaptation par ST de la bibliothèque ArduinoBLE, que l'Arduino IDE propose d'installer avec la bibliothèque STeaMi (voir [Bibliothèques STeaMi](../../demarrer/installation.md)). BleBeacon inclut aussi la bibliothèque STeaMi, avec `#include <STeaMi.h>` puis `#include <SteamiTemperature.h>`, pour lire la température. BleRssiProximity n'inclut que `<Arduino.h>` et `<STM32duinoBLE.h>`. STM32duinoBLE fournit l'objet `BLE`, qui représente la radio de la carte, et la classe `BLEDevice`, qui représente un appareil entendu.

Pour démarrer la radio :

- `BLE.begin()` démarre le second cœur et lui demande de lancer la pile Bluetooth, puis réinitialise la radio et la configure. Il renvoie `1` si tout s'est bien passé, `0` si une étape a échoué.
- `BLE.poll()` traite les messages arrivés de la radio. `BLE.available()` l'appelle déjà lui-même ; les exemples l'appellent en plus à chaque tour de `loop()`.

Côté balise, qui émet :

- `BLE.setLocalName(nom)` choisit le nom diffusé, celui que les récepteurs comparent.
- `BLE.setDeviceName(nom)` donne aussi ce nom à l'appareil dans sa table d'attributs (GATT), que seul un appareil connecté peut lire. BleBeacon refuse les connexions : cet appel n'a pas d'effet visible ici.
- `BLE.setAdvertisingInterval(n)` règle l'intervalle entre deux annonces, en unités de 0,625 ms : `160` donne 100 ms, `100` donne 62,5 ms.
- `BLE.setConnectable(false)` fait émettre des annonces sans accepter de connexion : la carte est une **balise** (_beacon_).
- `BLE.setManufacturerData(identifiant, données, longueur)` ajoute à l'annonce des « données du fabricant » : un identifiant d'entreprise sur deux octets, suivi d'octets libres.
- `BLE.advertise()` assemble l'annonce et lance la diffusion. Ensuite, c'est la radio qui émet toute seule, à l'intervalle choisi, même pendant un `delay()`. `BLE.stopAdvertise()` arrête la diffusion.

Côté récepteur, qui écoute :

- `BLE.scan(true)` lance l'écoute, en continu (la radio écoute 20 ms toutes les 20 ms). Avec `true`, chaque annonce reçue est signalée, et pas seulement la première de chaque appareil : c'est indispensable pour suivre l'évolution du RSSI. `BLE.stopScan()` arrête l'écoute.
- `BLE.available()` rend le prochain appareil entendu et le retire de la liste des appareils en attente. Quand la liste est vide, il rend un `BLEDevice` vide, faux dans un test : d'où la boucle `while ((device = BLE.available()))`, qui vide la liste à chaque tour de `loop()`. La liste ne garde qu'une entrée par appareil, mise à jour à chaque annonce : entre deux tours, un appareil n'est rendu qu'une fois, avec sa dernière mesure.
- `device.localName()` renvoie le nom diffusé par l'appareil, ou une chaîne vide s'il n'en diffuse pas.
- `device.rssi()` renvoie le RSSI du dernier paquet reçu de cet appareil, en dBm : un nombre négatif, d'autant plus proche de 0 que le signal est fort.

Un détail de la bibliothèque explique comment le nom arrive au récepteur. Une annonce contient au plus 31 octets ; STM32duinoBLE y met les données du fabricant, mais range le nom dans un second paquet, la **réponse au scan**. La balise ne l'envoie qu'à un récepteur qui la lui demande juste après avoir reçu l'annonce : c'est ce que fait `BLE.scan()`, qui fait un scan dit actif. `BLE.available()` ne rend une balise qu'une fois sa réponse reçue, et le RSSI lu ensuite est celui de cette réponse.

## BleBeacon {#blebeacon}

**Ce qu'on observe** : après la ligne de la bibliothèque qui donne la release de la carte, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, la console écrit le capteur utilisé, `Temperature sensor: BME280` sur une V1c, puis `BLE Beacon ready: STeaMi-Beacon`, avec le nom choisi, puis chaque seconde la température diffusée, par exemple `Advertising — T = 23.47 C`. Ce que la carte émet se voit depuis un autre appareil. Dans une application de scan BLE sur téléphone, comme nRF Connect ou LightBlue, une balise nommée `STeaMi-Beacon` apparaît, avec deux octets de données du fabricant, d'identifiant `0x0059`, qui changent avec la température.

[![La carte diffuse chaque seconde sa température sous le nom STeaMi-Beacon. Une application de scan BLE sur un téléphone montre ce nom et deux octets de données, 0x09 0x2B pour 23,47 °C.](/img/diagrams/pilote-ble-balise-arduino.svg)](pathname:///img/diagrams/pilote-ble-balise-arduino.svg)

Si aucun capteur de température ne répond, la bibliothèque écrit un message codé (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)), puis la console écrit `No temperature sensor:` suivi de la raison, par exemple `No temperature sensor: no answer`, et l'exemple s'arrête, avant même de démarrer la radio. Si une lecture échoue ensuite, la console écrit `Temperature read failed, advertising not updated.` : l'annonce n'est pas mise à jour, et le programme réessaie une seconde plus tard.

**Matériel** : une carte, de n'importe quelle release. Pour voir les annonces : un téléphone avec une application de scan BLE, ou une deuxième carte avec [BleRssiProximity](#blerssiproximity).

```cpp file=.external/arduino-steami/examples/BLE/BleBeacon/BleBeacon.ino

```

**Comment ça marche** : `setup()` prépare d'abord le capteur. `temperature.begin()` cherche le capteur de température de la release et renvoie `false` si aucun ne répond ; `chip()` donne le nom de celui qui a répondu. Dans `loop()`, `read()` lit une mesure en degrés Celsius, avec la calibration de la zone de configuration quand elle existe, ou renvoie `NAN` (voir l'exemple [Temperature](./steami-board/environnement/temperature.md)). Vient ensuite la radio : `BLE.begin()`, le nom `BEACON_NAME`, une annonce toutes les 100 ms (`160` × 0,625 ms) et `setConnectable(false)`, qui fait de la carte une balise.

Une annonce transporte peu d'octets. Plutôt qu'un nombre à virgule sur quatre octets, le programme envoie la température multipliée par 100, en nombre entier sur deux octets, l'octet de poids fort d'abord : 23,47 °C devient 2347, soit `09 2B` en hexadécimal. Un récepteur retrouve la température en divisant par 100. `setManufacturerData()` place ces deux octets dans les données du fabricant, après l'identifiant `0x0059`. Cet identifiant est attribué à Nordic Semiconductor : l'exemple l'emprunte, un produit réel utiliserait celui de son propre fabricant.

À chaque tour de `loop()`, le programme arrête la diffusion, change les données, puis la relance avec `advertise()`. Il attend ensuite une seconde avec `delay(1000)` ; pendant ce temps, la radio continue d'émettre toute seule toutes les 100 ms. Chaque température est donc répétée une dizaine de fois avant la suivante.

<EssayerExemple id="BLE/BleBeacon" />

## BleRssiProximity {#blerssiproximity}

**Ce qu'on observe** : après `BLE RSSI Proximity Scanner`, `Looking for: STeaMi-Beacon` et `Scanning...`, la console écrit une ligne à chaque annonce reçue de la balise, plusieurs fois par seconde, sous forme de jauge : `RSSI: -52 dBm | [===========>        ] 63%`. Quand les deux cartes se rapprochent, le RSSI monte vers -30 dBm et la jauge se remplit ; quand elles s'éloignent, ou qu'une main ou un corps passe entre elles, elle se vide. Tant que la balise n'est pas reçue, rien ne s'affiche après `Scanning...` : c'est ce qu'écrit une carte seule, sans balise à portée, par exemple une V1c d'essai.

[![Deux cartes côte à côte : RSSI: -38 dBm, 86%. Éloignées : RSSI: -76 dBm, 23%. Une main entre les deux : RSSI: -82 dBm, 13%.](/img/diagrams/pilote-ble-distance-arduino.svg)](pathname:///img/diagrams/pilote-ble-distance-arduino.svg)

**Matériel** : deux cartes, de n'importe quelle release. L'une exécute [BleBeacon](#blebeacon), avec son nom d'origine `STeaMi-Beacon` ; l'autre exécute BleRssiProximity.

```cpp file=.external/arduino-steami/examples/BLE/BleRssiProximity/BleRssiProximity.ino

```

**Comment ça marche** : `BLE.scan(true)` lance l'écoute. À chaque tour de `loop()`, le programme vide la liste des appareils entendus avec `BLE.available()` et ne garde que celui dont `localName()` vaut `STeaMi-Beacon` : les autres appareils Bluetooth de la pièce (téléphones, montres, écouteurs) sont ignorés.

Le RSSI varie beaucoup d'un paquet à l'autre, même quand rien ne bouge : le signal se réfléchit sur les murs et les meubles, et son trajet change avec l'orientation des cartes et les obstacles. Le programme fait donc la moyenne des 5 dernières valeurs (`RSSI_SAMPLES`), une **moyenne glissante** : elle lisse les variations, au prix d'un léger retard.

`rssiToProximity()` convertit ensuite la moyenne en pourcentage, de façon linéaire : -90 dBm (`RSSI_FAR`) donne 0 %, -30 dBm (`RSSI_NEAR`) donne 100 %, -60 dBm donne 50 %, et les valeurs au-delà sont ramenées à 0 ou 100 %. Ce pourcentage n'est pas une distance. En dBm, le signal perd à peu près la même quantité chaque fois que la distance double : la jauge baisse donc vite tout près de la balise, puis de plus en plus lentement. Les deux seuils sont fixés dans le code, pas mesurés : le croquis [Positionnement par trilatération](/docs/software/arduino/projets/plusieurs/ble-trilateration) montre comment passer du RSSI à une distance.

<EssayerExemple id="BLE/BleRssiProximity" />

## Pour aller plus loin

D'autres croquis, plus complets, se servent des annonces Bluetooth. Ils ont chacun leur page.

### Chasse au trésor {#blehotcold}

Une carte cache le trésor, l'autre le cherche : le RSSI donne une zone de proximité, de COLD à BURNING, à l'écran et en bips. Il faut deux cartes, avec le même croquis. Voir [Chasse au trésor chaud-froid](/docs/software/arduino/projets/plusieurs/ble-hot-cold).

### Relevé du RSSI {#blerssimapper}

Deux ou trois balises et un scanner relèvent le RSSI en plusieurs points d'une salle, dans le fichier `RSSI_MAP.CSV` du disque USB. Ces relevés servent aussi à régler les constantes de la [trilatération](#bletrilateration) : le RSSI mesuré à 1 m d'une balise, et la vitesse à laquelle il baisse avec la distance. Voir [Relevé du RSSI dans une salle](/docs/software/arduino/projets/plusieurs/ble-room-mapper).

### Trilatération {#bletrilateration}

Trois balises fixes et une carte mobile : le RSSI de chaque balise est converti en distance, et les trois distances en une position. Voir [Positionnement par trilatération](/docs/software/arduino/projets/plusieurs/ble-trilateration).

### Carte de la pièce {#bleindoormap}

La carte de la pièce fait partie du croquis de [trilatération](#bletrilateration) : il la dessine sur l'écran de la carte mobile, avec les balises, la position estimée et les distances, sans croquis à part.

### Thermomètre Xiaomi

La température et l'humidité de la carte, comparées à celles d'un thermo-hygromètre Xiaomi LYWSD03MMC reçues dans ses annonces BLE. Voir [Comparer la carte à un thermomètre Xiaomi](/docs/software/arduino/explorer/radio/programmes/reference).
