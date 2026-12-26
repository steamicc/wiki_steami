---
title: Détecteur de proximité
sidebar_position: 2
description: 'Une jauge monte quand une carte balise se rapproche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets rssi -->

# Détecteur de proximité

![Un personnage à antenne avance pas à pas vers un autre, dont le tableau montre des barres de plus en plus hautes](/img/software/explorer/radio-proximite-banniere.webp)

Ce croquis estime si une carte est proche ou loin d'une autre, d'après la force du signal Bluetooth.

Deux cartes avec le même croquis. Au démarrage, un compte à rebours de 10 s laisse choisir le rôle : bouton UP tenu, la carte devient la balise `Beacon_M1` ; sinon, elle devient le scanner, qui moyenne la puissance reçue de la balise (RSSI, 2 mesures) et l'affiche en jauge de proximité de 0 à 100 %, de −90 dBm (loin) à −30 dBm (tout près).

**Matériel** : deux cartes, V1a, V1b ou V1c. La balise peut aussi venir d'une carte en MicroPython : elle envoie la même annonce.

La balise `Beacon_M1` sert aussi à d'autres croquis : [Chasse au trésor chaud-froid](/docs/software/arduino/projets/plusieurs/ble-hot-cold), par exemple.

**En MicroPython** : [Détecteur de proximité](/docs/software/micropython/explorer/radio/programmes/proximite).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, puis HAUT : BALISE, sinon : SCANNER et le compte à rebours 5s... en bas](/img/software/arduino/activites/ble-rssi-proximity-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même écran et même trame, donc une balise et un scanner de versions différentes se comprennent. Le scanner regarde toutes les 50 ms si une annonce de la balise est arrivée et ne compte que la dernière, au lieu de chaque annonce.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity-radio/ble-rssi-proximity-radio.ino

```

<EssayerExemple id="activites/ble-rssi-proximity-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-rssi-proximity/ble-rssi-proximity.ino

```

<EssayerExemple id="activites/ble-rssi-proximity" source="sample" />

## Essayer

[![Tout près de la balise, −30 dBm et une jauge rouge à 100 % ; entre les deux, −60 dBm et 50 % ; loin, −90 dBm et une jauge vide](/img/diagrams/radio-proximite.svg)](pathname:///img/diagrams/radio-proximite.svg)

1. Lancer le croquis sur la première carte : l'écran affiche « CHOIX MODE » et le compte à rebours. Tenir le bouton UP au moins une seconde, car il n'est lu qu'une fois par seconde : la carte affiche « MODE BALISE », puis « BALISE ».
2. Lancer le même croquis, ou l'autre version, sur la deuxième carte sans toucher aux boutons : après 10 s, elle affiche « MODE SCANNER », puis « PROXIMITÉ » dès qu'elle entend la balise. Sans balise, elle reste sur « MODE SCANNER ».
3. Rapprocher les deux cartes : la jauge monte, et devient rouge au-dessus de 70 %. Le moniteur série écrit chaque force de signal et sa moyenne.
4. Éloigner les cartes : la jauge descend.
5. Passer une main entre les deux cartes sans les bouger : le signal peut baisser, alors que la distance n'a pas changé.
