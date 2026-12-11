---
title: Bluetooth Low Energy
sidebar_position: 1
description: "Le Bluetooth Low Energy de la carte STeaMi en Arduino : pile radio, échanges entre cartes avec SteamiRadio, recherche d'appareils voisins et publication d'une mesure."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore voisins rssi -->

Les croquis sont complets, avec l'installation de la bibliothèque STeaMi : voir [Communication](/docs/software/arduino/communication).

<TOCInline toc={toc} />

Le Bluetooth Low Energy s'utilise avec la bibliothèque **STM32duinoBLE**, proposée automatiquement à l'installation de STeaMi. Elle déclare l'objet `BLE` : recherche d'appareils, annonces, services GATT, connexions. Il suffit d'inclure `<STM32duinoBLE.h>`.

Deux façons de s'en servir :

- [**Bluetooth entre cartes**](#bluetooth-entre-cartes) : la classe `SteamiRadio` de la bibliothèque STeaMi. La carte annonce un nom et une valeur, et elle écoute les annonces des autres cartes, sans connexion. Quelques lignes suffisent, et les cartes programmées en MicroPython ou en blocs l'entendent.
- **STM32duinoBLE directement**, à partir de [Chercher les appareils voisins](#chercher-les-appareils-voisins) : l'objet `BLE` donne accès à tout le Bluetooth, services standard et connexions compris. `SteamiRadio` s'appuie elle-même sur cet objet.

## La pile radio

La radio est pilotée par le second cœur du STM32WB55, qui exécute une pile radio installée à part. Sans elle, le Bluetooth ne démarre pas : `BLE.begin()` renvoie `0`. Dans ce cas, vérifier la pile et l'installer au besoin : voir [Pile radio Bluetooth](/docs/software/preparer/pile-radio). Téléverser un croquis n'efface pas la pile radio.

## Bluetooth entre cartes {#bluetooth-entre-cartes}

Une carte **annonce** : elle diffuse sans arrêt son nom et une valeur, un nombre entier ou un court texte. Les autres cartes **écoutent** : chacune retient la dernière annonce de chaque appareil entendu, avec la force de son signal. Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle. La classe `SteamiRadio` de la bibliothèque STeaMi s'en charge, sur les trois releases.

Pour s'en servir :

- installer **STM32duinoBLE** : l'Arduino IDE propose de l'installer avec la bibliothèque STeaMi ; sinon, la chercher dans le gestionnaire de bibliothèques. PlatformIO la déclare déjà dans `platformio.ini` ;
- avoir une bibliothèque STeaMi à jour (voir [Bibliothèques STeaMi](/docs/software/arduino/installation)) : une compilation qui s'arrête sur `SteamiRadio.h: No such file or directory` signale une bibliothèque trop ancienne ;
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

### Appeler update() dans loop() {#appeler-update-dans-loop}

La radio de la carte ne sait pas annoncer et écouter en même temps. Quand le croquis fait les deux, `SteamiRadio` alterne : elle annonce environ 0,3 s, puis écoute environ 0,3 s, soit à peu près 0,6 s par cycle. Ces changements et la réception des annonces se font dans `update()`. Appeler `radio.update()` à chaque tour de `loop()`, et attendre avec `millis()` plutôt qu'avec un long `delay()` : pendant un `delay(1000)`, la radio ne change pas de phase et n'entend rien. Les méthodes de lecture appellent aussi `update()`, mais un croquis qui ne lit rien pendant un moment a besoin de son propre appel.

### L'exemple Radio {#exemple-radio}

L'exemple **Radio** de la bibliothèque (**Fichier → Exemples → STeaMi → STEAMI_BOARD → Radio**) annonce un compteur qui augmente chaque seconde et écrit dans le moniteur série les cartes STeaMi entendues, avec leur compteur et la force de leur signal. Le téléverser sur deux cartes ou plus : voir l'exemple [Radio](/docs/software/arduino/exemples/steami-board/carte/radio), avec son bouton **Essayer sur la carte**.

### Avec MicroPython et les blocs {#steamiradio-micropython-blocs}

`SteamiRadio` envoie les mêmes annonces que la classe `steami.Radio` de MicroPython et que les [blocs Radio](/docs/software/blocs/communication/bluetooth#bluetooth-entre-cartes) : une carte programmée en Arduino, une carte en MicroPython et une carte en blocs s'entendent, dans les deux sens. L'exemple Radio entend ainsi le programme <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> de la bibliothèque MicroPython, qui fait la même chose. Les nombres de 1 et 2 octets, les textes et le nom seul passent de l'une à l'autre. Une même carte garde aussi le même nom, qu'elle soit programmée en Arduino ou en MicroPython.

| MicroPython (`steami.Radio`)                      | Arduino (`SteamiRadio`)                                        |
| ------------------------------------------------- | -------------------------------------------------------------- |
| `advertise(value=v)`, `advertise(nom, v, size=1)` | `advertise(v)`, `advertise(nom, v, 1)`                         |
| `set_interval(ms)`, `stop_advertising()`          | `setInterval(ms)`, `stopAdvertising()`                         |
| `value(nom)` : nombre, texte ou `None`            | `hasValue(nom)` et `value(nom)`, `hasText(nom)` et `text(nom)` |
| `rssi(nom)` : `None` si l'appareil est muet       | `heard(nom)` et `rssi(nom)`                                    |
| `devices(debut)` : une liste                      | `devices(liste, max, debut)`                                   |
| `set_max_age(ms)`                                 | `setMaxAge(ms)`                                                |
| la radio tourne en fond                           | `update()` dans `loop()`                                       |

### Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio alterne, environ 0,6 s par cycle. Une nouvelle valeur met jusqu'à un cycle pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `heard()` et `hasValue()` renvoient alors `false`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Le nom reste, l'adresse change** : l'adresse Bluetooth de la carte change à chaque démarrage, alors que le nom donné par `name()` reste le même. Pour reconnaître une carte, se fier à son nom.
- **`SteamiRadio` ou `BLE`, pas les deux** : `SteamiRadio` prend la main sur l'objet `BLE`. Un croquis utilise l'un ou l'autre, et un seul objet `SteamiRadio`.

## Chercher les appareils voisins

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

## Publier une mesure

Ce croquis fait de la carte un thermomètre Bluetooth. Il annonce le nom `STeaMi-temp` et le service standard **Environmental Sensing** (0x181A), dont la caractéristique **Temperature** (0x2A6E) contient la température en centièmes de degré. Une application de test Bluetooth, comme nRF Connect ou LightBlue, s'y connecte et lit la valeur, ou s'y abonne pour la recevoir chaque seconde (comportement côté téléphone à confirmer).

La température vient de `SteamiTemperature`, qui choisit le capteur de la carte : le BME280 sur une V1c, le WSEN-HIDS ou le WSEN-PADS sur une V1a ou une V1b. Le même croquis tourne donc sur les trois releases.

```cpp file=.external/arduino-steami-sample/examples/communication/ble-temperature/ble-temperature.ino

```

<EssayerExemple id="communication/ble-temperature" source="sample" />

`BLE.poll()` doit être appelé souvent : `loop()` ne contient donc pas de `delay()`, et la mesure part quand une seconde s'est écoulée, d'après `millis()`. Le croquis ne gère qu'un appareil connecté à la fois : d'après le code de STM32duinoBLE, l'annonce reprend d'elle-même après la déconnexion.

Sur une V1c, le moniteur affiche d'abord `Annonce de STeaMi-temp`, puis, à la première mesure, la ligne `[STeaMi] Board V1c (…)` de la bibliothèque STeaMi, qui reconnaît alors la carte, puis une ligne `Température : … °C` chaque seconde.

## Aller plus loin

Les exemples de la bibliothèque STeaMi sont dans **Fichier → Exemples → STeaMi → BLE** : l'exemple **BleBeacon** diffuse le nom de la carte et sa température (`SteamiTemperature`), sur les trois releases, et **BleRssiProximity** estime la proximité d'une balise par la force du signal. Le jeu du chaud-froid, le relevé du RSSI et la trilatération sont des croquis des [activités Bluetooth](/docs/software/arduino/activites/bluetooth). Le croquis **ReferenceXiaomi** compare la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces.

Exemples à essayer sur la carte : [Exemples BLE](/docs/software/arduino/exemples/ble).
