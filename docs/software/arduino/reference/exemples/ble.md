---
title: Exemples BLE
sidebar_label: BLE (Bluetooth)
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore rssi trilaterate pvvx bthome mibeacon humidite Ramenee Ecart xiaomi -->

# Exemples BLE : Bluetooth Low Energy

Avant le premier essai sur une carte neuve, ou si `BLE.begin()` échoue, cliquer sur **Vérifier la pile radio** au-dessus du code : le bouton lit la pile radio de la carte et l'installe si besoin (voir [Depuis le wiki](/docs/software/preparer/pile-radio#depuis-le-wiki)). Ce bouton n'existe qu'avec Chrome ou Edge : avec un autre navigateur, installer la pile avec DapLink-EasyFlash (voir [Installer la pile](/docs/software/preparer/pile-radio#installer-la-pile)).

Le Bluetooth Low Energy (BLE) permet à la carte d'échanger avec d'autres appareils par radio, dans la bande des 2,4 GHz. Les exemples de cette page n'en utilisent que la forme la plus simple, sans connexion : une carte **diffuse des annonces** (_advertising_), de courts paquets radio répétés à intervalle régulier, et une autre carte **les écoute** (_scan_) en mesurant la force du signal reçu, le **RSSI** (_Received Signal Strength Indicator_). Plus les deux cartes sont proches, plus le signal reçu est fort : de ce RSSI, les exemples tirent une proximité, puis une distance, puis une position dans une pièce.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

La radio est intégrée au microcontrôleur principal, le [STM32WB55](/docs/hardware/main-components/stm32wb55), avec une antenne intégrée au circuit imprimé. Elle est la même sur les trois releases de la carte, **V1a, V1b et V1c** (voir [Révisions de la carte](/docs/hardware/revisions)). Aucun exemple ne dépend de la release. **BleBeacon**, le seul exemple de la bibliothèque qui lise un capteur, diffuse la température avec la classe `SteamiTemperature` : celle du BME280 sur une V1c, celle du WSEN-HIDS, sinon du WSEN-PADS, sur une V1a ou une V1b (voir [Pression, humidité et température](../../explorer/environnement.md)).

Le STM32WB55 a deux cœurs : le programme Arduino tourne sur le premier, le second fait fonctionner la radio avec son propre firmware, la **pile radio** (_wireless stack_). Les exemples ont donc besoin d'une pile Bluetooth installée sur la carte. Pour les STM32WB, le [README de la bibliothèque STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE#readme) demande le firmware **BLE HCILayer** (fichier `stm32wbxx_BLE_HCILayer_fw.bin`). Il s'installe depuis Chrome ou Edge avec le bouton **Vérifier la pile radio** (voir [Depuis le wiki](/docs/software/preparer/pile-radio#depuis-le-wiki)), ou, avec un autre navigateur, avec DapLink-EasyFlash (voir [Installer la pile](/docs/software/preparer/pile-radio#installer-la-pile)). Sur une V1c où ce firmware était installé (version 1.20.0), `BLE.begin()` a réussi dans tous les exemples qui l'atteignaient : la console a continué jusqu'au menu ou jusqu'à la ligne `Scanning...` (`Scanning for beacons...` pour certains). Seul BleBeacon s'est arrêté avant : au moment de l'essai, il lisait encore directement le capteur WSEN-HIDS, absent de la V1c. Si `BLE.begin()` échoue, il renvoie `0` : les exemples écrivent alors `BLE init failed!` et s'arrêtent. Sans pile radio, ce message n'arrive pas tout de suite : d'après le code de la bibliothèque, elle attend jusqu'à 10 s la réponse du second cœur avant d'abandonner, et certaines de ses attentes n'ont pas de limite, si bien que la console peut aussi rester muette. Quand, après une dizaine de secondes, la console n'est pas allée jusqu'au menu, jusqu'à cette ligne `Scanning` ou, pour BleBeacon, jusqu'à `BLE Beacon ready: STeaMi-Beacon`, ou que `BLE init failed!` apparaît, cliquer d'abord sur **Vérifier la pile radio**, au-dessus du code (Chrome ou Edge ; sinon, DapLink-EasyFlash).

Les exemples **BleBeacon** et **BleRssiProximity** sont ceux de la bibliothèque STeaMi, dans **Fichier → Exemples → STeaMi → BLE** de l'Arduino IDE. Ils écrivent leurs messages en anglais. Ils n'utilisent ni l'écran, qui garde l'image laissée par le programme précédent, ni la LED Bluetooth. La section [Aller plus loin](../../explorer/radio/ble-avance.md#aller-plus-loin) de la page Bluetooth LE avancé les présente en une phrase ; ici, chacun est détaillé. Les autres viennent du dépôt des croquis du wiki, [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample) : [BleHotCold](#blehotcold), [BleRssiMapper](#blerssimapper), [BleTrilateration](#bletrilateration) et [BleIndoorMap](#bleindoormap) sont des croquis des [activités Bluetooth](../../explorer/radio/programmes.md), qui se pilotent au D-PAD et utilisent l'écran, et [ReferenceXiaomi](#referencexiaomi) affiche ses mesures sur l'écran. Tous existent aussi en MicroPython, avec les mêmes noms de balises, le même format d'annonce et les mêmes positions de balises : `beacon.py` et `rssi_proximity.py` dans le dossier [lib/ble/examples](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ble/examples) de micropython-steami-lib, les autres dans [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample).

Sauf BleBeacon et ReferenceXiaomi, ces exemples demandent **plusieurs cartes** : des balises qui émettent, et une carte qui écoute. Les récepteurs reconnaissent les balises à leur nom :

| Exemple          | Rôle de la carte | Nom émis ou cherché                    | Cartes en tout                      |
| ---------------- | ---------------- | -------------------------------------- | ----------------------------------- |
| BleBeacon        | balise           | émet `STeaMi-Beacon`, ou le nom choisi | 1 par balise                        |
| BleRssiProximity | récepteur        | cherche `STeaMi-Beacon`                | 2 : une balise BleBeacon + celle-ci |
| ReferenceXiaomi  | récepteur        | cherche un thermomètre Xiaomi          | 1, avec un Xiaomi LYWSD03MMC        |

Le nom émis par BleBeacon est la constante `BEACON_NAME`, en tête du croquis : `STeaMi-Beacon`, celui que cherche BleRssiProximity. Le programme téléversé depuis cette page garde ce nom. D'après le commentaire du croquis, un autre nom doit tenir en 29 caractères au plus : la bibliothèque l'envoie dans la réponse au scan, de 31 octets (voir plus bas), et coupe un nom plus long, que les récepteurs ne reconnaîtraient plus. Les croquis des activités qui cherchent `Beacon_M1` à `Beacon_M3` n'ont pas besoin de BleBeacon : chaque carte choisit son rôle et son nom dans un menu au D-PAD.

Dans une salle où plusieurs groupes travaillent en même temps, toutes les balises d'un même exemple émettent le même nom, et un récepteur mélange alors leurs signaux dans une seule moyenne. Donner à chaque groupe ses propres noms, à la fois dans la balise (`BEACON_NAME` de BleBeacon, dans un [Codespace](../../outils/codespace.md) ou dans l'[Arduino IDE](../../outils/arduino-ide.md)) et dans le récepteur (`BEACON_NAME` de BleRssiProximity), puis recompiler : les programmes téléversés depuis cette page gardent les noms d'origine.

Pour programmer plusieurs cartes depuis cette page, les brancher une par une : brancher la première, cliquer sur **Essayer sur la carte**, puis la débrancher. La page indique que la carte a été débranchée ; brancher la suivante et cliquer de nouveau sur **Essayer sur la carte**. Une carte programmée garde son programme : il suffit ensuite de l'alimenter, par sa batterie ou par un câble USB.

## Le driver en bref

Pour la radio, les exemples ne passent pas par un driver STeaMi : ils utilisent la bibliothèque **STM32duinoBLE** (`#include <STM32duinoBLE.h>`), l'adaptation par ST de la bibliothèque ArduinoBLE, que l'Arduino IDE propose d'installer avec la bibliothèque STeaMi (voir [Bibliothèques STeaMi](../../demarrer/installation.md)). Seul BleBeacon inclut aussi la bibliothèque STeaMi, avec `#include <STeaMi.h>` puis `#include <SteamiTemperature.h>`, pour lire la température. BleRssiProximity, l'autre exemple de la bibliothèque, n'inclut que `<Arduino.h>` et `<STM32duinoBLE.h>`. STM32duinoBLE fournit l'objet `BLE`, qui représente la radio de la carte, et la classe `BLEDevice`, qui représente un appareil entendu.

Pour démarrer la radio :

- `BLE.begin()` démarre le second cœur et lui demande de lancer la pile Bluetooth, puis réinitialise la radio et la configure. Il renvoie `1` si tout s'est bien passé, `0` si une étape a échoué.
- `BLE.poll()` traite les messages arrivés de la radio. `BLE.available()` l'appelle déjà lui-même ; les exemples l'appellent en plus à chaque tour de `loop()`.

Côté balise, qui émet :

- `BLE.setLocalName(nom)` choisit le nom diffusé, celui que les récepteurs comparent.
- `BLE.setDeviceName(nom)` donne aussi ce nom à l'appareil dans sa table d'attributs (GATT), que seul un appareil connecté peut lire. Les balises des exemples refusent les connexions : cet appel n'a pas d'effet visible ici.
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

Si aucun capteur de température ne répond, la bibliothèque écrit un message codé (voir [Les messages](../../explorer/avance/carte.md#les-messages)), puis la console écrit `No temperature sensor:` suivi de la raison, par exemple `No temperature sensor: no answer`, et l'exemple s'arrête, avant même de démarrer la radio. Si une lecture échoue ensuite, la console écrit `Temperature read failed, advertising not updated.` : l'annonce n'est pas mise à jour, et le programme réessaie une seconde plus tard.

**Matériel** : une carte, de n'importe quelle release. Pour voir les annonces : un téléphone avec une application de scan BLE, ou une deuxième carte avec [BleRssiProximity](#blerssiproximity).

```cpp file=.external/arduino-steami/examples/BLE/BleBeacon/BleBeacon.ino

```

**Comment ça marche** : `setup()` prépare d'abord le capteur. `temperature.begin()` cherche le capteur de température de la release et renvoie `false` si aucun ne répond ; `chip()` donne le nom de celui qui a répondu. Dans `loop()`, `read()` lit une mesure en degrés Celsius, avec la calibration de la zone de configuration quand elle existe, ou renvoie `NAN` (voir l'exemple [Temperature](./steami-board/environnement/temperature.md)). Vient ensuite la radio : `BLE.begin()`, le nom `BEACON_NAME`, une annonce toutes les 100 ms (`160` × 0,625 ms) et `setConnectable(false)`, qui fait de la carte une balise.

Une annonce transporte peu d'octets. Plutôt qu'un nombre à virgule sur quatre octets, le programme envoie la température multipliée par 100, en nombre entier sur deux octets, l'octet de poids fort d'abord : 23,47 °C devient 2347, soit `09 2B` en hexadécimal. Un récepteur retrouve la température en divisant par 100. `setManufacturerData()` place ces deux octets dans les données du fabricant, après l'identifiant `0x0059`. Cet identifiant est attribué à Nordic Semiconductor : l'exemple l'emprunte, un produit réel utiliserait celui de son propre fabricant.

À chaque tour de `loop()`, le programme arrête la diffusion, change les données, puis la relance avec `advertise()`. Il attend ensuite une seconde avec `delay(1000)` ; pendant ce temps, la radio continue d'émettre toute seule toutes les 100 ms. Chaque température est donc répétée une dizaine de fois avant la suivante.

<EssayerExemple id="BLE/BleBeacon" />

## BleRssiProximity {#blerssiproximity}

**Ce qu'on observe** : après `BLE RSSI Proximity Scanner`, `Looking for: STeaMi-Beacon` et `Scanning...`, la console écrit une ligne à chaque annonce reçue de la balise, plusieurs fois par seconde, sous forme de jauge : `RSSI: -52 dBm | [===========>        ] 63%`. Quand les deux cartes se rapprochent, le RSSI monte vers -30 dBm et la jauge se remplit ; quand elles s'éloignent, ou qu'une main ou un corps passe entre elles, elle se vide. Tant que la balise n'est pas reçue, rien ne s'affiche après `Scanning...` : c'est ce qu'écrit une carte seule, sans balise à portée, par exemple une V1c d'essai.

**Matériel** : deux cartes, de n'importe quelle release. L'une exécute [BleBeacon](#blebeacon), avec son nom d'origine `STeaMi-Beacon` ; l'autre exécute BleRssiProximity.

```cpp file=.external/arduino-steami/examples/BLE/BleRssiProximity/BleRssiProximity.ino

```

**Comment ça marche** : `BLE.scan(true)` lance l'écoute. À chaque tour de `loop()`, le programme vide la liste des appareils entendus avec `BLE.available()` et ne garde que celui dont `localName()` vaut `STeaMi-Beacon` : les autres appareils Bluetooth de la pièce (téléphones, montres, écouteurs) sont ignorés.

Le RSSI varie beaucoup d'un paquet à l'autre, même quand rien ne bouge : le signal se réfléchit sur les murs et les meubles, et son trajet change avec l'orientation des cartes et les obstacles. Le programme fait donc la moyenne des 5 dernières valeurs (`RSSI_SAMPLES`), une **moyenne glissante** : elle lisse les variations, au prix d'un léger retard.

`rssiToProximity()` convertit ensuite la moyenne en pourcentage, de façon linéaire : -90 dBm (`RSSI_FAR`) donne 0 %, -30 dBm (`RSSI_NEAR`) donne 100 %, -60 dBm donne 50 %, et les valeurs au-delà sont ramenées à 0 ou 100 %. Ce pourcentage n'est pas une distance. En dBm, le signal perd à peu près la même quantité chaque fois que la distance double : la jauge baisse donc vite tout près de la balise, puis de plus en plus lentement. Les deux seuils sont fixés dans le code, pas mesurés : [BleTrilateration](#bletrilateration) montre comment passer du RSSI à une distance.

<EssayerExemple id="BLE/BleRssiProximity" />

## BleHotCold {#blehotcold}

La chasse au trésor est un croquis des activités Bluetooth, dans le dossier [activites/ble-hot-cold](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-hot-cold) du dépôt arduino-steami-sample. Deux cartes téléversent le même croquis : UP et DOWN choisissent le trésor (TREASURE) ou le chercheur (SEEKER), RIGHT valide, LEFT revient au choix. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit le RSSI lissé en zone de proximité (COLD, WARM, HOT, BURNING), l'affiche avec une jauge et un visage sur l'écran, et bipe de plus en plus vite.

**Matériel** : deux cartes, de n'importe quelle release, avec le même croquis.

La description, ce qu'on observe et le code se trouvent sur la page [Chasse au trésor chaud-froid](../../projets/plusieurs.md#ble-hot-cold).

L'exemple MicroPython équivalent est [Chasse au trésor chaud-froid](../../../micropython/projets/plusieurs.md#ble-hot-cold).

## BleRssiMapper {#blerssimapper}

Le relevé du RSSI est un croquis des activités Bluetooth, dans le dossier [activites/ble-room-mapper](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-room-mapper) du dépôt arduino-steami-sample. Les cartes téléversent le même croquis : UP et DOWN parcourent le menu, RIGHT valide. Une carte BEACON s'annonce sous le nom `Beacon_M1`, `Beacon_M2` ou `Beacon_M3` ; la carte SCANNER affiche le RSSI de chaque balise, RIGHT enregistre un point et LEFT arrête. Les mesures vont dans le fichier `RSSI_MAP.CSV` du disque USB de la carte, au format `point_id,beacon_name,rssi`. Chaque entrée dans le mode SCANNER **efface le fichier précédent**, après une question (KEEP FILE ou ERASE IT) quand la flash contient déjà un fichier.

**Matériel** : trois ou quatre cartes, de n'importe quelle release : deux ou trois balises et un scanner.

La description, ce qu'on observe et le code se trouvent sur la page [Relevé du RSSI dans une salle](../../projets/plusieurs.md#ble-room-mapper). Ces relevés servent aussi à régler les constantes de [BleTrilateration](#bletrilateration) : le RSSI mesuré à 1 m d'une balise, et la vitesse à laquelle il baisse avec la distance.

L'exemple MicroPython équivalent est [Relevé du RSSI dans une salle](../../../micropython/projets/plusieurs.md#ble-room-mapper).

## BleTrilateration {#bletrilateration}

La trilatération est un croquis des activités Bluetooth, dans le dossier [activites/ble-trilateration](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-trilateration) du dépôt arduino-steami-sample. Trois cartes balises fixes (`Beacon_M1`, `Beacon_M2` et `Beacon_M3`, choisies dans le menu au D-PAD) et une carte mobile téléversent le même croquis. La carte mobile moyenne le RSSI de chaque balise, le convertit en distance avec le modèle d'affaiblissement logarithmique, calcule sa position par trilatération, la lisse, et la dessine sur l'écran : les balises en carrés, la position estimée en point, les distances en bas. Une balise muette depuis 3 s est ignorée.

**Matériel** : quatre cartes, de n'importe quelle release, et un mètre ruban pour placer les balises aux positions du croquis (`Beacon_M1` en (0, 0), `Beacon_M2` à (420, 0) et `Beacon_M3` à (330, 278), en centimètres) ; pour d'autres positions, modifier les constantes du croquis.

La description, l'étalonnage et le code se trouvent sur la page [Positionnement par trilatération](../../projets/plusieurs.md#ble-trilateration).

L'exemple MicroPython équivalent est [Positionnement par trilatération](../../../micropython/projets/plusieurs.md#ble-trilateration).

## BleIndoorMap {#bleindoormap}

La carte de la pièce fait partie de [BleTrilateration](#bletrilateration) : le croquis de trilatération la dessine sur l'écran de la carte mobile, avec les balises, la position estimée et les distances, sans croquis à part.

**Matériel** : le même que pour [BleTrilateration](#bletrilateration).

Le croquis et sa description se trouvent sur la page [Positionnement par trilatération](../../projets/plusieurs.md#ble-trilateration), dans le dossier [activites/ble-trilateration](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-trilateration) du dépôt arduino-steami-sample.

L'exemple MicroPython équivalent est [Positionnement par trilatération](../../../micropython/projets/plusieurs.md#ble-trilateration).

## ReferenceXiaomi {#referencexiaomi}

Ce croquis sert à **contrôler les capteurs de la carte** : il compare la température et l'humidité qu'elle mesure à celles d'un thermo-hygromètre du commerce, un Xiaomi **LYWSD03MMC** posé à côté d'elle, qui diffuse ses mesures dans ses annonces BLE. La carte écoute ces annonces, sans se connecter au thermomètre, et affiche les deux mesures et leur écart sur son écran : une photo de la carte suffit ensuite pour garder la trace de la comparaison. Le croquis vient du dépôt [arduino-steami-sample](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/ble/reference-xiaomi), et non de la bibliothèque STeaMi : il n'est pas dans le menu **Fichier → Exemples** de l'Arduino IDE.

**Ce qu'on observe** : l'écran porte le titre `Référence BLE`, puis la ligne `Carte` avec la température et l'humidité de la carte, par exemple `26.1C 25.0%`. L'écran est redessiné chaque seconde. Tant qu'aucun thermomètre n'est reçu, il affiche en dessous `Xiaomi ?` et `recherche...` ; ensuite, il affiche :

| Ligne de l'écran                  | Contenu                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `Carte`, puis `26.1C 25.0%`       | température et humidité relative mesurées par la carte                                                       |
| nom du thermomètre, ou fin de MAC | nom BLE diffusé par le thermomètre, par exemple `ATC_A1B2C3`, sinon les trois derniers octets de son adresse |
| `21.1C 38.3%`                     | température et humidité reçues du thermomètre                                                                |
| `HR à Tc 28.4%`                   | humidité qu'aurait l'air du thermomètre à la température de la carte (Tc), voir plus bas                     |
| `Ecart`, puis `+5.0C -3.4%`       | carte moins thermomètre : d'abord la température, puis l'humidité de la carte moins « HR à Tc »              |
| `-62dB 3s`                        | force du signal reçu du thermomètre (RSSI) et âge de sa dernière annonce, en secondes                        |

`--` marque une mesure absente. Les mesures de la carte et du thermomètre, ainsi que « HR à Tc », viennent d'un essai sur une V1c, avec deux thermomètres, décrit dans la [PR du croquis](https://github.com/steamicc/arduino-steami-sample/pull/30) : carte à 26,1 °C et 25,0 %, thermomètre à 21,1 °C et 38,3 %, « HR à Tc » à 28,4 %. La ligne `Ecart` n'a pas été relevée pendant l'essai : ses valeurs sont une illustration, la différence des valeurs affichées. Comme le croquis calcule l'écart sur les mesures non arrondies, l'écran peut afficher un dixième de plus ou de moins. Le nom, le RSSI et l'âge de la dernière ligne ne sont que des exemples.

La console écrit d'abord l'en-tête d'un tableau CSV, `t_s;adresse;rssi;format;T_ref;HR_ref;T_carte;HR_carte;HR_ref_a_T_carte`, puis, toutes les 5 secondes, une ligne de valeurs séparées par des points-virgules : temps écoulé en secondes, adresse et RSSI du thermomètre affiché, format de ses annonces (voir plus bas), sa température et son humidité, celles de la carte, puis « HR à Tc ». Chaque nouveau thermomètre entendu est signalé par une ligne qui commence par `#`, par exemple `# capteur A4:C1:38:A1:B2:C3 ATC_A1B2C3 pvvx`. Pour enregistrer ce tableau dans un fichier, utiliser un moniteur série qui sait le faire, à 115200 bauds, après avoir quitté cette page (voir plus haut).

**Matériel** : une carte, de n'importe quelle release, et un thermomètre Xiaomi LYWSD03MMC équipé du firmware **pvvx** ([ATC_MiThermometer](https://github.com/pvvx/ATC_MiThermometer)), qui remplace le firmware d'origine. Le croquis lit trois des quatre formats d'annonce de ce firmware : « custom » (celui de pvvx), « atc1441 » et **BTHome v2** non chiffré. Il ne lit pas le quatrième, le format Xiaomi (MiBeacon, UUID `0xFE95`), ni chiffré ni en clair : c'est aussi le format du firmware d'origine de Xiaomi, qui **chiffre** ses mesures. Dans la console, le croquis signale un thermomètre qui diffuse ce format (format `mibeacon`), mais ne l'affiche pas. Le README du projet pvvx explique comment installer son firmware sans ouvrir le thermomètre, depuis un navigateur qui gère le Web Bluetooth, et comment choisir le format des annonces. Le programme est le même sur les trois releases : la température et l'humidité de la carte viennent du capteur WSEN-HIDS sur une V1a ou une V1b, du BME280 sur une V1c (voir [Pression, humidité et température](../../explorer/environnement.md)). Il n'a été essayé que sur une V1c, avec son écran rond GC9A01 ; sur une V1a ou une V1b, il doit afficher les mêmes lignes sur l'écran SSD1327, en niveaux de gris.

Poser la carte et le thermomètre côte à côte et attendre une dizaine de minutes avant de comparer : la carte s'échauffe en fonctionnant, et les deux capteurs ne réagissent pas à la même vitesse.

```cpp file=.external/arduino-steami-sample/examples/ble/reference-xiaomi/reference-xiaomi.ino

```

**Comment ça marche** : `setup()` démarre l'écran, les capteurs de la carte (`SteamiTemperature` et `SteamiHumidity`, voir [Reconnaître la carte](../../explorer/avance/carte.md)), puis la radio, et lance l'écoute avec `BLE.scan(true)`, qui rend chaque nouvelle annonce d'un appareil, donc chaque nouvelle mesure. Contrairement aux exemples de la bibliothèque, le croquis ne s'arrête pas si `BLE.begin()` échoue : il écrit `BLE indisponible : vérifier la pile radio de la carte` et continue d'afficher les mesures de la carte, avec `Xiaomi ?` et `recherche...` à la place du thermomètre. Ce message demande de cliquer sur **Vérifier la pile radio**, au-dessus du code.

À chaque tour de `loop()`, `ecouter()` vide la liste des appareils entendus et lit, pour chacun, les octets bruts de son annonce avec `advertisementData()`, 31 octets au plus. Une annonce est une suite de champs : un octet de longueur, un octet de type, puis les données. Le croquis ne garde que les champs de type `0x16`, les **données de service** : un identifiant de service sur deux octets, l'UUID, l'octet de poids faible d'abord, suivi des données du service. L'UUID et la taille des données indiquent le format :

| UUID     | Format (colonne `format` du CSV) | Contenu lu par le croquis                                                                                                                                                                                                                                                                |
| -------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `0x181A` | `pvvx`, 15 octets ou plus        | adresse MAC sur 6 octets, à l'envers ; température en centièmes de °C et humidité en centièmes de %, sur deux octets chacune, l'octet de poids faible d'abord                                                                                                                            |
| `0x181A` | `atc1441`, 13 ou 14 octets       | adresse MAC sur 6 octets, dans l'ordre ; température en dixièmes de °C sur deux octets, l'octet de poids fort d'abord ; humidité en % entiers sur un octet                                                                                                                               |
| `0xFCD2` | `bthome`                         | BTHome v2 : un octet d'information (bit 0 à 1 si chiffré : l'annonce est ignorée), puis des objets, chacun un identifiant suivi de sa valeur ; le croquis lit la température (`0x02`, centièmes de °C, ou `0x45`, dixièmes) et l'humidité (`0x03`, centièmes de %, ou `0x2E`, % entiers) |
| `0xFE95` | `mibeacon`                       | MiBeacon (firmware d'origine de Xiaomi, ou pvvx au format Xiaomi), chiffré ou non : non lu                                                                                                                                                                                               |

Le reste de l'annonce (tension de la batterie, compteur…) n'est pas lu. Une annonce BTHome ne porte pas d'adresse MAC : le croquis prend alors l'adresse BLE de l'appareil. Il lit un objet BTHome après l'autre, grâce à une table de la taille de chaque objet, et s'arrête au premier objet inconnu, en gardant ce qu'il a déjà lu.

Le croquis garde en mémoire jusqu'à 8 thermomètres ; au-delà, un nouveau remplace celui entendu il y a le plus longtemps. Avec `CIBLE` vide (`""`), il affiche le thermomètre le mieux reçu, en pratique le plus proche, parmi ceux entendus dans les 60 dernières secondes (`OUBLI_MS`). Pour ne pas sauter d'un thermomètre à l'autre quand deux sont côte à côte, avec presque le même RSSI, il garde celui qu'il affiche jusqu'à ce qu'un autre soit reçu au moins 6 dB plus fort (`HYSTERESIS`). Pour imposer un thermomètre, donner à `CIBLE` son adresse MAC ou son nom BLE, puis recompiler : le croquis téléversé depuis cette page garde `CIBLE` vide.

**La ligne « HR à Tc »** corrige l'échauffement de la carte. Son capteur mesure un air un peu plus chaud que celui de la pièce ; or, pour une même quantité de vapeur d'eau, l'humidité relative baisse quand la température monte. Comparer directement les deux humidités mélangerait donc l'erreur du capteur et cet échauffement. `humiditeRamenee()` calcule l'humidité qu'aurait l'air du thermomètre s'il était porté à la température de la carte, avec la **formule de Magnus**, qui donne la pression de vapeur saturante en hPa : E(t) = 6,112 × exp(17,62 × t / (243,12 + t)). L'humidité ramenée vaut HR × E(T thermomètre) / E(T carte). Dans l'exemple ci-dessus, avec les valeurs arrondies de l'écran, 38,3 % × E(21,1) / E(26,1) donne environ 28,3 % ; l'écran de l'essai affichait 28,4 %, calculé sur les mesures non arrondies. L'écart qui reste, environ 25,0 − 28,3 = −3,3 %, est le désaccord entre les deux capteurs, sans l'effet de l'échauffement.

**Limites** :

- Le firmware d'origine du LYWSD03MMC ne convient pas : il faut d'abord installer le firmware pvvx, et choisir le format custom (pvvx), atc1441 ou BTHome v2 non chiffré. Le format Xiaomi (MiBeacon) n'est pas lu, même non chiffré, et les annonces BTHome chiffrées sont ignorées.
- Lors de l'essai décrit dans la PR, les annonces d'un thermomètre arrivaient par à-coups, toutes les 5 à 15 secondes : certaines se perdent pendant le rafraîchissement de l'écran. La dernière ligne de l'écran montre l'âge de la dernière annonce ; il dépasse donc souvent quelques secondes sans que ce soit une panne.
- Le thermomètre a lui aussi sa propre erreur de mesure : il sert de **référence** pour repérer un décalage de la carte, pas d'étalon. Pour corriger la température de la carte, voir [Calibrations](../../explorer/avance/carte.md#calibrations).
- L'écran n'affiche pas le symbole °, et `Ecart` est écrit sans accent : seules les lignes `Référence BLE` et `HR à Tc` en portent.

Le même programme existe en MicroPython, dans le dossier <LienSample id="ble/reference-xiaomi" /> du dépôt micropython-steami-sample.

<EssayerExemple id="ble/reference-xiaomi" source="sample" />
