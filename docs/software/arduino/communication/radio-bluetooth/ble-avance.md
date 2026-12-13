---
title: Bluetooth LE avancé
sidebar_position: 5
description: "Écoute brute des trames radio, programmation directe avec STM32duinoBLE, recherche active d'appareils voisins et activités BLE en Arduino."
---

import TOCInline from '@theme/TOCInline';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore rssi voisins -->

# Bluetooth LE avancé

Pour aller au-delà des fonctions de `SteamiRadio`, la bibliothèque **STM32duinoBLE** (`#include <STM32duinoBLE.h>`) expose directement l'objet `BLE` : recherche active d'appareils, annonces personnalisées, services GATT et connexions. `SteamiRadio` s'appuie elle-même sur cet objet.

<TOCInline toc={toc} />

## Écoute brute des trames radio {#ecoute-brute-des-trames-radio}

La classe `SteamiRadio` propose un mode d'écoute brute pour inspecter les trames des [messages radio](./messages-radio.md) de **tous les groupes** sans rien émettre. C'est ce mode qu'utilise la sonde Arduino de l'[écouteur radio](./ecouteur-radio.md).

| Méthode               | Ce qu'elle fait                                                                                                                                                                                                                                                                                                |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sniff(on)`           | Passe en écoute continue de toutes les trames dont la donnée fabricant commence par le marqueur `0x03`, tous groupes confondus (`on = true` par défaut). Tant que `sniff` est actif, la carte n'émet rien (`advertise()`, `send()` et `sendValue()` renvoient `false`). `sniff(false)` revient au mode normal. |
| `receiveFrame(frame)` | Lit la plus ancienne trame brute dans une structure `SteamiRadioFrame` (`data`, `length`, `rssi`) et renvoie `true`, ou `false` si la file est vide. File de 16 trames sans dédoublonnage ; appelle `update()` avant de lire.                                                                                  |

Le croquis complet de la sonde :

```cpp file=.external/arduino-steami-sample/examples/kit-cyber/ecouteur/ecouteur.ino

```

<EssayerExemple id="kit-cyber/ecouteur" source="sample" />

## Chercher les appareils voisins avec `STM32duinoBLE` {#chercher-les-appareils-voisins-avec-stm32duinoble}

Contrairement à `radio.scan()` (qui garde 16 appareils), ce croquis pilote `BLE` directement : il gère un tableau de 32 appareils, effectue une recherche active (qui demande aussi la réponse de scan contenant souvent le nom) et trie les résultats du signal le plus fort au plus faible :

```cpp file=.external/arduino-steami-sample/examples/communication/ble-voisins/ble-voisins.ino

```

<EssayerExemple id="communication/ble-voisins" source="sample" />

Un RSSI proche de −40 dBm signale un appareil tout près ; vers −90 dBm, il est loin ou derrière un obstacle. Un appareil qui n'annonce pas de nom s'affiche avec « ? ». Sur une V1c, la liste arrive 5 secondes après `Recherche pendant 5 secondes...`, et une nouvelle recherche part toutes les 15 secondes environ (5 s de recherche, puis 10 s d'attente).

## Aller plus loin {#aller-plus-loin}

Les exemples de la bibliothèque STeaMi sont dans **Fichier → Exemples → STeaMi → BLE** : l'exemple **BleBeacon** diffuse le nom de la carte et sa température (`SteamiTemperature`), sur les trois releases, et **BleRssiProximity** estime la proximité d'une balise par la force du signal. Le jeu du chaud-froid, le relevé du RSSI et la trilatération sont des croquis des [activités Bluetooth](/docs/software/arduino/activites/bluetooth). Le croquis **ReferenceXiaomi** compare la température et l'humidité de la carte à celles d'un thermomètre Xiaomi LYWSD03MMC reçues dans ses annonces.

Exemples à essayer sur la carte : [Exemples BLE](/docs/software/arduino/exemples/ble).

## Voir aussi

- La même page [en MicroPython](/docs/software/micropython/communication/radio-bluetooth/ble-avance) et [en Blocs](/docs/software/blocs/communication/radio-bluetooth/ble-avance).
- Documentation de la bibliothèque [STM32duinoBLE](https://github.com/stm32duino/STM32duinoBLE).
