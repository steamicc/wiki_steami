---
title: Annonces et proximité
sidebar_position: 3
description: 'Diffuser un état en continu, écouter plusieurs cartes STeaMi, mesurer la force du signal (RSSI) et chercher les appareils Bluetooth voisins en Arduino avec SteamiRadio.'
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';
import micropython from '@site/micropython.json';

<!-- cspell:ignore rssi voisins -->

# Annonces et proximité

![Un crieur sur une caisse parle dans un porte-voix ; trois personnages l'écoutent, de près et de loin](/img/software/explorer/radio-annonces-banniere.webp)

Contrairement aux [messages radio](./messages-radio.md) qui envoient un message ponctuel dans une file, les **annonces radio** fonctionnent comme une balise :

- une carte **annonce** : elle diffuse en continu son nom et une petite valeur (un nombre entier ou un court texte), sans bloquer le croquis ;
- les autres cartes **écoutent** : chacune retient la dernière annonce reçue de chaque appareil entendu, ainsi que la **force du signal (RSSI, en dBm)**, qui diminue avec la distance.

Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle. La classe `SteamiRadio` s'en charge sur les trois releases (voir les [prérequis](./index.md#prerequis-steamiradio) et la [pile radio](./index.md#la-pile-radio)).

[![Une carte balise annonce son nom et la valeur 42 : une carte tout près et une carte plus loin lisent la même valeur, avec un signal d'environ −40 dBm puis −90 dBm](/img/diagrams/radio-annonces.svg)](pathname:///img/diagrams/radio-annonces.svg)

<TOCInline toc={toc} />

## Premier essai en quelques lignes {#bluetooth-entre-cartes}

Ce fragment annonce le nombre `42` sous le nom de la carte et lit en parallèle la valeur annoncée par une autre carte :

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

### Appeler `update()` dans `loop()` {#appeler-update-dans-loop}

La radio de la carte ne sait pas annoncer et écouter en même temps. Quand le croquis fait les deux, `SteamiRadio` alterne : elle annonce de 0,1 à 0,35 s, puis écoute de 0,1 à 0,35 s, des durées tirées au hasard pour que deux cartes ne restent pas longtemps sans s'entendre. Ces changements et la réception des annonces se font dans `update()`. Appeler `radio.update()` à chaque tour de `loop()`, et attendre avec `millis()` plutôt qu'avec un long `delay()` : pendant un `delay(1000)`, la radio ne change pas de phase et n'entend rien.

## 1. Diffuser une mesure en continu (balise)

Une balise mesure régulièrement sa température et la diffuse en continu dans son annonce, en centièmes de degré, tout en l'affichant à l'écran :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon-radio/ble-beacon-radio.ino

```

<EssayerExemple id="activites/ble-beacon-radio" source="sample" />

### Essayer la balise

Une seule carte suffit, avec un téléphone et une application de scan Bluetooth comme nRF Connect.

1. Lancer le croquis : l'écran affiche « BALISE BLE », la température et le nom de la carte.
2. Chercher ce nom dans l'application. Il n'y a pas besoin de se connecter.
3. Lire les données fabricant : la température × 100, sur deux octets, l'octet de poids faible en premier. Une carte à 21,37 °C donne `0x5908`.
4. Poser un doigt sur le capteur de température : la valeur affichée et les données fabricant changent.

## 2. Écouter une balise et mesurer la proximité

Ce croquis se téléverse sur deux cartes. La première, choisie avec le bouton UP au démarrage, devient la balise `Beacon_M1`, qui annonce son nom seul, sans valeur. L'autre écoute (`radio.listen()`) et utilise `radio.rssi(nom)` pour estimer la proximité. Elle ne cherche que ce nom : la balise de température précédente n'est pas prise en compte. Repères : autour de −30 à −40 dBm, la balise est tout près ; vers −90 dBm, elle est loin ou derrière un obstacle.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity-radio/ble-rssi-proximity-radio.ino

```

<EssayerExemple id="activites/ble-rssi-proximity-radio" source="sample" />

### Essayer la proximité

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

Il faut deux cartes. Avec une seule, le scanner reste sur « MODE SCANNER ».

1. Lancer le croquis sur la première carte et tenir le bouton UP pendant le compte à rebours, au moins une seconde : l'écran affiche « MODE BALISE », puis « BALISE » et `Beacon_M1`.
2. Lancer le croquis sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise.
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. Les éloigner : elle descend.
4. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.

## 3. Annoncer et écouter en même temps

Une carte peut à la fois diffuser sa propre valeur et lire celles des autres cartes STeaMi présentes dans la salle :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv-radio/ble-steami-adv-radio.ino

```

<EssayerExemple id="activites/ble-steami-adv-radio" source="sample" />

Pour un exemple console encore plus court, voir aussi l'exemple [Radio](/docs/software/arduino/reference/exemples/steami-board/carte/radio) de la bibliothèque (`Fichier → Exemples → STeaMi → STEAMI_BOARD → Radio`), qui s'entend directement avec <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> en MicroPython.

### Essayer l'échange

1. Lancer le croquis sur une première carte : l'écran affiche son nom et « Moi : » suivi de la distance mesurée, en mm. Approcher une main du capteur de distance : le nombre diminue.
2. Lancer le même croquis sur une deuxième carte : chaque écran ajoute une ligne, avec les 4 derniers caractères du nom de l'autre carte et sa distance. Le moniteur série écrit aussi `Reçu de STeaMi-… : … mm`.
3. Approcher une main de la première carte : le nombre change aussi sur la deuxième.
4. Ajouter d'autres cartes : l'écran en montre 4 au plus, celles au signal le plus fort. Une carte éteinte ou hors de portée disparaît au bout de 3 s.

## 4. Chercher les appareils Bluetooth voisins

`radio.scan(5000)` écoute tous les appareils Bluetooth alentour pendant 5 secondes, puis `radio.devices()` range les appareils du signal le plus fort au plus faible :

```cpp file=.external/arduino-steami-sample/examples/communication/ble-voisins-radio/ble-voisins-radio.ino

```

<EssayerExemple id="communication/ble-voisins-radio" source="sample" />

Un appareil qui n'annonce pas de nom s'affiche par son adresse Bluetooth, et la radio garde 16 appareils au plus. Pour la version complète avec `STM32duinoBLE` directement (32 appareils et recherche active), voir [Bluetooth LE avancé](./ble-avance.md#chercher-les-appareils-voisins-avec-stm32duinoble).

### Essayer la recherche

[![La carte écoute pendant 5 secondes, puis la console liste un téléphone à −40 dBm, une montre à −65 dBm et un casque à −90 dBm, du signal le plus fort au plus faible](/img/diagrams/radio-voisins.svg)](pathname:///img/diagrams/radio-voisins.svg)

Une seule carte suffit.

1. Lancer le croquis et ouvrir le moniteur série : `Recherche pendant 5 secondes...` s'écrit, puis la liste arrive, une ligne par appareil, avec la force du signal et le nom.
2. Rapprocher de la carte un des appareils de la liste, par exemple une autre carte en balise, et attendre la recherche suivante, 10 s plus tard : il remonte dans la liste.
3. L'emporter plus loin : il redescend, ou disparaît s'il est hors de portée.

## Récapitulatif des méthodes

| Méthode                                               | Ce qu'elle fait                                                                                                                                                                                                                               |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`                                             | Démarre la radio et renvoie `true` si elle tourne. Facultatif : les autres méthodes l'appellent au premier usage. Sans [pile radio](./index.md#la-pile-radio), renvoie `false` avec `E10`.                                                    |
| `name()`                                              | Le nom fixe de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce (`STeaMi-37DE`). Identique en Arduino et en MicroPython.                                                                                          |
| `advertise(valeur)`, `advertise(valeur, 1)`           | Annonce `name()` et un entier jusqu'à `stopAdvertising()`, sans bloquer : de −32768 à 32767 (2 octets, par défaut) ou de −128 à 127 (1 octet). Un flottant est arrondi comme `round()` en MicroPython.                                        |
| `advertise(nom, valeur)`, `advertise(nom, valeur, 1)` | La même chose sous un autre nom (25 octets au plus).                                                                                                                                                                                          |
| `advertise(nom, texte)`                               | Un nom et un texte UTF-8 : 26 octets moins la longueur du nom (soit 15 octets avec `name()`). Pour le nom de la carte : `advertise(radio.name(), "été")`.                                                                                     |
| `advertise()`, `advertise(nom)`                       | Le nom seul, sans valeur.                                                                                                                                                                                                                     |
| `setInterval(ms)`                                     | Temps entre deux annonces, de 20 à 10240 ms (30 ms au départ).                                                                                                                                                                                |
| `stopAdvertising()`                                   | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                                                         |
| `listen()`, `listen(false)`                           | Écoute en fond les annonces des autres appareils, ou arrête l'écoute.                                                                                                                                                                         |
| `received(nom)`                                       | `true` si une annonce de cet appareil est arrivée depuis l'appel précédent, comme `wasPressed()` pour un bouton.                                                                                                                              |
| `hasValue(nom)`, `value(nom)`                         | Si sa dernière annonce porte un nombre entier, et ce nombre (`0` sinon).                                                                                                                                                                      |
| `hasText(nom)`, `text(nom)`                           | Si sa dernière annonce porte un texte, et ce texte (`""` sinon).                                                                                                                                                                              |
| `heard(nom)`, `rssi(nom)`                             | Si l'appareil a été entendu depuis 3 s, et la force du signal en dBm (`0` s'il est muet).                                                                                                                                                     |
| `devices(liste, max, debut)`                          | Range dans `liste` les noms des appareils entendus depuis 3 s qui commencent par `debut` (`""` : tous), du signal le plus fort au plus faible, et renvoie leur nombre. Un tableau de `SteamiRadio::MAX_DEVICES` (16) chaînes les reçoit tous. |
| `scan(ms)`                                            | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée et renvoie le nombre d'appareils entendus. C'est la seule méthode d'annonce/écoute qui bloque le croquis.                                                             |
| `setMaxAge(ms)`                                       | Change le délai d'oubli d'un appareil muet (3000 ms au départ).                                                                                                                                                                               |
| `end()`                                               | Arrête l'annonce et l'écoute, et oublie les appareils entendus.                                                                                                                                                                               |
| `update()`                                            | Reçoit les annonces et fait alterner la radio entre annonce et écoute.                                                                                                                                                                        |

En C++, une méthode ne peut pas renvoyer « rien » comme le `None` de MicroPython : `hasValue()` et `hasText()` indiquent ce que porte l'annonce avant de lire `value()` ou `text()`, et `heard()` indique si `rssi()` a un sens. Les méthodes qui échouent renvoient `false` et ne changent rien à l'annonce en cours.

### Correspondance MicroPython ↔ Arduino {#steamiradio-micropython-blocs}

| MicroPython (`steami.Radio`)                                            | Arduino (`SteamiRadio`)                                              |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------- |
| `advertise(value=v)`, `advertise(nom, v, size=1)`                       | `advertise(v)`, `advertise(nom, v, 1)`                               |
| `set_interval(ms)`, `stop_advertising()`                                | `setInterval(ms)`, `stopAdvertising()`                               |
| `value(nom)` : nombre, texte ou `None`                                  | `hasValue(nom)` et `value(nom)`, `hasText(nom)` et `text(nom)`       |
| `rssi(nom)` : `None` si l'appareil est muet                             | `heard(nom)` et `rssi(nom)`                                          |
| `devices(debut)` : une liste                                            | `devices(liste, max, debut)`                                         |
| `set_max_age(ms)`                                                       | `setMaxAge(ms)`                                                      |
| `set_group()`, `send()`, `send_value()`, `receive()`, `show_activity()` | `setGroup()`, `send()`, `sendValue()`, `receive()`, `showActivity()` |
| `sniff()`, `receive_frame()`                                            | `sniff()`, `receiveFrame()`                                          |
| la radio tourne en fond                                                 | `update()` dans `loop()`                                             |

## Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio alterne, de 0,2 à 0,7 s par cycle. Une nouvelle valeur met quelques cycles au plus pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `heard()` et `hasValue()` renvoient alors `false`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **Le nom reste, l'adresse change** : l'adresse Bluetooth de la carte change à chaque démarrage, alors que le nom donné par `name()` reste le même. Pour reconnaître une carte, se fier à son nom.
- **`SteamiRadio` ou `BLE`, pas les deux** : `SteamiRadio` prend la main sur l'objet `BLE`. Un croquis utilise l'un ou l'autre, et un seul objet `SteamiRadio`.

## Voir aussi

- [Messages radio](./messages-radio.md) : envoyer des textes ou mesures ponctuels par groupe.
- La même page [en Blocs](/docs/software/blocs/explorer/radio/annonces-radio) et [en MicroPython](/docs/software/micropython/explorer/radio/annonces-radio).
