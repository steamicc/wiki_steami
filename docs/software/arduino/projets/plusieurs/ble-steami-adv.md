---
title: Réseau de cartes qui partagent leur distance
sidebar_position: 6
description: 'Chaque carte annonce sa mesure et affiche celles des autres.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Réseau de cartes qui partagent leur distance

Ce projet existe en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio`, qui écrit les trames elle-même (voir [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio)). La **version complète** écrit tout avec STM32duinoBLE.

Chaque carte mesure une distance avec son capteur VL53L1X, l'annonce sous le nom `STeaMi-` suivi des deux derniers octets de son adresse, écoute les autres cartes STeaMi et affiche sa distance et celles des 4 cartes entendues le plus récemment. Elle alterne une écoute de 200 à 711 ms, 250 ms de pause, 200 ms d'annonce non connectable et 200 ms de pause. La durée de chaque écoute est tirée au hasard : sans cela, deux cartes démarrées ensemble annonceraient en même temps et pourraient ne jamais s'entendre. La distance part en mm, dans des données fabricant de 2 octets (entier signé de 16 bits, petit-boutiste), et vaut −1 quand le capteur ne voit rien.

**Matériel** : deux cartes ou plus, V1a, V1b ou V1c, chacune avec la [pile radio](/docs/software/preparer/pile-radio). Le mode ÉMETTRE de la démo à menus, [Le tour de la carte en un programme](/docs/software/arduino/projets/objets/demo), parle le même format.

**Ce qu'on observe** : chaque carte affiche sa distance et celles des autres. Le moniteur série suit les phases (`Tâche BLE : scan en cours...`, `Tâche BLE : annonce en cours...`) et les distances reçues (`Reçu de STeaMi-… : … mm`).

**En MicroPython** : [Réseau de cartes qui partagent leur distance](/docs/software/micropython/projets/plusieurs/ble-steami-adv).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : STeaMi-D767 en haut et, en dessous, Moi : 106](/img/software/arduino/activites/ble-steami-adv-v1c.webp)

</Release>
</ReleaseTabs>

**Version simplifiée**, avec `SteamiRadio` : même trame, donc les cartes des deux versions se voient. La radio alterne d'elle-même annonce et écoute, de 0,2 à 0,7 s par cycle, et le moniteur série n'écrit plus les phases. L'écran a la même forme que sur la photo ; il montre les 4 cartes au signal le plus fort, et le nom `STeaMi-XXXX` vient de l'identifiant de la puce, qui ne change pas d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv-radio/ble-steami-adv-radio.ino

```

<EssayerExemple id="activites/ble-steami-adv-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/ble-steami-adv/ble-steami-adv.ino

```

<EssayerExemple id="activites/ble-steami-adv" source="sample" />

**Pour comprendre** : [Mesurer la distance](/docs/software/arduino/explorer/distance/mesurer) et [Annonces et proximité](/docs/software/arduino/explorer/radio/annonces-radio).
