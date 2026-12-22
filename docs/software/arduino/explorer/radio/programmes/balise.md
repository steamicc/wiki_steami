---
title: Une balise
sidebar_position: 1
description: 'Annoncer sa température à tous les appareils voisins.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Une balise

Une balise Bluetooth envoie de courtes annonces, sans se connecter : tout appareil à portée peut les lire. Ce croquis fait de la carte une balise qui annonce sa température.

La carte annonce son nom, `STeaMi-` suivi des deux derniers octets de son adresse, et sa température dans les données fabricant : l'identifiant 0xFFFF, réservé aux essais, puis la température en centièmes de degré (entier signé de 16 bits, petit-boutiste). L'annonce, non connectable, est mise à jour chaque seconde.

**Matériel** : une carte, V1a, V1b ou V1c, et un téléphone avec une application comme nRF Connect pour lire la trame.

**Ce qu'on observe** : l'écran montre « BALISE BLE », la température et le nom annoncé. Dans l'application, la carte apparaît sous ce nom, avec ses données fabricant.

**En MicroPython** : [Une balise](/docs/software/micropython/explorer/radio/programmes/balise).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : BALISE BLE en haut, la température 27.0 en grands chiffres avec C en dessous, puis le nom STeaMi-FE37 de la carte et Annonce en cours](/img/software/arduino/activites/ble-beacon-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même écran et même température. La trame est celle de `SteamiRadio` et des blocs Bluetooth : le nom, puis la température seule en centièmes de degré, sans drapeaux ni identifiant de fabricant. Le nom `STeaMi-XXXX` vient de l'identifiant de la puce et reste le même d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon-radio/ble-beacon-radio.ino

```

<EssayerExemple id="activites/ble-beacon-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-beacon/ble-beacon.ino

```

<EssayerExemple id="activites/ble-beacon" source="sample" />
