---
title: Annonces et proximité
sidebar_position: 3
description: 'Diffuser un état en continu, écouter plusieurs cartes STeaMi, mesurer la force du signal (RSSI) et chercher les appareils Bluetooth voisins en MicroPython.'
---

import TOCInline from '@theme/TOCInline';
import micropython from '@site/micropython.json';

<!-- cspell:ignore rssi asyncio activites aioble -->

# Annonces et proximité

![Un crieur sur une caisse parle dans un porte-voix ; trois personnages l'écoutent, de près et de loin](/img/software/explorer/radio-annonces-banniere.webp)

Contrairement aux [messages radio](./messages-radio.md) qui envoient un message ponctuel dans une file, les **annonces radio** fonctionnent comme une balise :

- une carte **annonce** : elle diffuse en continu son nom et une petite valeur (un nombre entier ou un court texte), sans bloquer le programme ;
- les autres cartes **écoutent** : chacune retient la dernière annonce reçue de chaque appareil entendu, ainsi que la **force du signal (RSSI, en dBm)**, qui diminue avec la distance.

Il n'y a pas de connexion : une carte qui annonce est entendue par toutes celles qui écoutent autour d'elle. La classe `steami.Radio` s'en charge sur les trois releases, sans `asyncio` (firmware v0.64.0 ou plus récent, avec la [pile radio](./index.md#la-pile-radio)).

[![Une carte balise annonce son nom et la valeur 42 : une carte tout près et une carte plus loin lisent la même valeur, avec un signal d'environ −40 dBm puis −90 dBm](/img/diagrams/radio-annonces.svg)](pathname:///img/diagrams/radio-annonces.svg)

<TOCInline toc={toc} />

## Premier essai en quelques lignes {#bluetooth-entre-cartes}

Ce fragment annonce le nombre `42` sous le nom de la carte et lit en parallèle la valeur annoncée par une autre carte :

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

## 1. Diffuser une mesure en continu (balise)

Une balise mesure régulièrement sa température et la diffuse en continu dans son annonce, en centièmes de degré, tout en l'affichant à l'écran. Le programme `activites/ble-beacon` (version `main-vittascience.py`) le fait directement avec `steami.Radio` :

```python file=.external/micropython-steami-sample/examples/activites/ble-beacon/main-vittascience.py

```

**Dossier** : <LienSample id="activites/ble-beacon" />.

### Essayer la balise

Une seule carte suffit, avec un téléphone et une application de scan Bluetooth comme nRF Connect.

1. Lancer le programme : l'écran affiche « BALISE BLE », la température et le nom de la carte.
2. Chercher ce nom dans l'application. Il n'y a pas besoin de se connecter.
3. Lire les données fabricant : la température × 100, sur deux octets, l'octet de poids faible en premier. Une carte à 21,37 °C donne `0x5908`.
4. Poser un doigt sur le capteur de température : la valeur affichée et les données fabricant changent.

## 2. Écouter une balise et mesurer la proximité

Deux cartes exécutent ce même programme. L'une, choisie avec le bouton UP du D-PAD au démarrage, devient la balise `Beacon_M1`, qui annonce son nom seul. L'autre écoute cette balise (`radio.listen()`) et utilise `radio.rssi(nom)` pour estimer la proximité : autour de −30 à −40 dBm, la balise est tout près ; vers −90 dBm, elle est loin ou derrière un obstacle. Ce programme ne reconnaît pas la balise de la section précédente, qui annonce un autre nom.

```python file=.external/micropython-steami-sample/examples/activites/ble-rssi-proximity/main-vittascience.py

```

**Dossier** : <LienSample id="activites/ble-rssi-proximity" />.

### Essayer la proximité

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

Il faut deux cartes. Avec une seule, le scanner reste sur « MODE SCANNER ».

1. Lancer le programme sur la première carte et tenir le bouton UP pendant le compte à rebours, au moins une seconde : l'écran affiche « MODE BALISE », puis « BALISE » et `Beacon_M1`.
2. Lancer le programme sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise.
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. Les éloigner : elle descend.
4. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.

## 3. Annoncer et écouter en même temps

Une carte peut à la fois diffuser sa propre valeur et lire celles des autres cartes STeaMi présentes dans la salle. L'exemple `activites/ble-steami-adv` (version `main-vittascience.py`) illustre cet échange symétrique :

```python file=.external/micropython-steami-sample/examples/activites/ble-steami-adv/main-vittascience.py

```

**Dossier** : <LienSample id="activites/ble-steami-adv" />.

Pour un exemple console encore plus court, voir aussi <a href={`https://github.com/steamicc/micropython-steami-lib/blob/${micropython.version}/lib/steami/examples/radio.py`}><code>radio.py</code></a> dans la bibliothèque, qui annonce un compteur qui augmente chaque seconde et liste les cartes STeaMi entendues avec leur compteur et leur RSSI.

### Essayer l'échange

1. Lancer le programme sur une première carte : l'écran affiche son nom et « Moi : » suivi de la distance mesurée, en mm. Approcher une main du capteur de distance : le nombre diminue.
2. Lancer le même programme sur une deuxième carte : chaque écran ajoute une ligne, avec les 4 derniers caractères du nom de l'autre carte et sa distance. La console écrit aussi `Reçu de STeaMi-… : … mm`.
3. Approcher une main de la première carte : le nombre change aussi sur la deuxième.
4. Ajouter d'autres cartes : l'écran en montre 4 au plus, celles au signal le plus fort. Une carte éteinte ou hors de portée disparaît au bout de 3 s.

## 4. Chercher les appareils Bluetooth voisins

`radio.scan(5000)` écoute tous les appareils Bluetooth alentour pendant 5 secondes (cartes STeaMi, mais aussi téléphones, montres, casques), puis `radio.devices('')` renvoie la liste triée du signal le plus fort au plus faible :

```python file=.external/micropython-steami-sample/examples/communication/ble-voisins/main-vittascience.py

```

**Dossier** : <LienSample id="communication/ble-voisins" />.

Un appareil qui n'annonce pas de nom apparaît par son adresse Bluetooth. Pour une version de bas niveau avec `aioble` (sans la limite de 16 appareils, et avec l'adresse de chacun), voir [Bluetooth LE avancé](./ble-avance.md#chercher-les-appareils-voisins-avec-aioble).

### Essayer la recherche

[![La carte écoute pendant 5 secondes, puis la console liste un téléphone à −40 dBm, une montre à −65 dBm et un casque à −90 dBm, du signal le plus fort au plus faible](/img/diagrams/radio-voisins.svg)](pathname:///img/diagrams/radio-voisins.svg)

Une seule carte suffit.

1. Lancer le programme et attendre 5 secondes : la console écrit une ligne par appareil, avec la force du signal et le nom, puis le nombre d'appareils trouvés.
2. Rapprocher de la carte un des appareils de la liste, par exemple une autre carte en balise, puis relancer le programme : il remonte dans la liste.
3. L'emporter plus loin et relancer : il redescend, ou disparaît s'il est hors de portée.

## Récapitulatif des méthodes

| Méthode                                            | Ce qu'elle fait                                                                                                                                                                                            |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `begin()`                                          | Démarre la radio et renvoie `True` si elle tourne. Facultatif : les autres méthodes l'appellent au premier usage. Sans [pile radio](./index.md#la-pile-radio), renvoie `False` avec le message `E10`.      |
| `name()`                                           | Le nom fixe de la carte : `STeaMi-` suivi de 4 caractères tirés de l'identifiant de la puce (par exemple `STeaMi-37DE`). Identique en MicroPython et en Arduino.                                           |
| `advertise(value=v)`, `advertise(value=v, size=1)` | Annonce `name()` et un entier jusqu'à `stop_advertising()`, sans bloquer : de −32768 à 32767 (2 octets, par défaut) ou de −128 à 127 (1 octet). Un flottant est arrondi par `round()`.                     |
| `advertise(nom, v)`, `advertise(nom, v, size=1)`   | La même chose sous un autre nom.                                                                                                                                                                           |
| `advertise(nom, texte)`                            | Un nom et un texte UTF-8, accents compris : 26 octets moins la longueur du nom (soit 15 octets avec `name()`). Pour le nom de la carte : `advertise(value='été')`.                                         |
| `advertise()`, `advertise(nom)`                    | Le nom seul, sans valeur.                                                                                                                                                                                  |
| `set_interval(ms)`                                 | Temps entre deux annonces, 20 ms au moins (30 ms au départ).                                                                                                                                               |
| `stop_advertising()`                               | Arrête l'annonce ; l'écoute continue.                                                                                                                                                                      |
| `listen()`, `listen(False)`                        | Écoute en fond les annonces des autres appareils, ou arrête l'écoute.                                                                                                                                      |
| `received(nom)`                                    | `True` si une annonce de cet appareil est arrivée depuis l'appel précédent, comme `was_pressed()` pour un bouton.                                                                                          |
| `value(nom)`                                       | La valeur de sa dernière annonce : un nombre, un texte, ou `None` (annonce sans valeur, appareil inconnu ou muet).                                                                                         |
| `rssi(nom)`                                        | La force du signal de sa dernière annonce en dBm, ou `None` s'il est muet.                                                                                                                                 |
| `devices(debut)`                                   | La liste des noms des appareils entendus qui commencent par `debut` (`''` : tous), du signal le plus fort au plus faible. Un appareil sans nom figure par son adresse ; la carte elle-même n'y est jamais. |
| `scan(ms)`                                         | Oublie les appareils déjà entendus, puis écoute pendant la durée donnée et renvoie le nombre d'appareils entendus. C'est la seule méthode d'annonce/écoute qui bloque le programme.                        |
| `set_max_age(ms)`                                  | Change le délai d'oubli d'un appareil muet (3000 ms au départ).                                                                                                                                            |
| `end()`                                            | Arrête l'annonce et l'écoute, oublie les appareils entendus et rend la main sur le Bluetooth.                                                                                                              |

Une valeur trop grande, un texte trop long ou un intervalle trop court lèvent `ValueError`. La correspondance exacte des méthodes avec `SteamiRadio` est détaillée sur la [page Arduino jumelle](/docs/software/arduino/explorer/radio/annonces-radio#steamiradio-micropython-blocs).

## Limites {#limites-bluetooth}

- **Annoncer et écouter à la fois** : la radio ne sait pas faire les deux en même temps. `steami.Radio` alterne en fond : elle annonce de 0,1 à 0,35 s, puis écoute de 0,1 à 0,35 s, des durées tirées au hasard pour que deux cartes ne restent pas longtemps sans s'entendre. Une nouvelle valeur met quelques cycles au plus pour arriver.
- **16 appareils au plus** : la carte retient 16 appareils. Dans une salle pleine d'appareils Bluetooth, les appareils sans nom sortent les premiers, puis les plus anciens.
- **3 secondes de silence** : un appareil muet depuis 3 s est oublié. `value()` et `rssi()` renvoient alors `None`, et il sort de `devices()`.
- **Pas de connexion** : une annonce n'a pas d'accusé de réception. Une annonce perdue est remplacée par la suivante.
- **`steami.Radio` ou `aioble`, pas les deux** : `steami.Radio` prend la main sur les événements Bluetooth (`ble.irq`). Un programme utilise l'un ou l'autre, et un seul objet `Radio`.

## Voir aussi

- Essayer un échange d'annonces sans carte, entre deux onglets : [le simulateur de STeaMi Python](../../outils/steami-python/simulateur/radio-bluetooth/deux-cartes.md), ou [le mode multicarte (en Blocs)](/docs/software/blocs/explorer/radio/annonces-radio#essayer-sans-deuxieme-carte).
- [Messages radio](./messages-radio.md) : envoyer des textes ou mesures ponctuels par groupe.
- La même page [en Blocs](/docs/software/blocs/explorer/radio/annonces-radio) et [en Arduino](/docs/software/arduino/explorer/radio/annonces-radio).
