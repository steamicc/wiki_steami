---
title: Chasse au trésor chaud-froid
sidebar_position: 5
description: "Une carte cachée, une carte qui dit si l'on s'en approche."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Chasse au trésor chaud-froid

Une carte cachée est le trésor, l'autre aide à la trouver : elle bipe de plus en plus vite quand on s'en approche. Les deux ont le même croquis. UP et DOWN choisissent TRÉSOR ou CHERCHEUR, RIGHT valide ; sans appui sur RIGHT, le choix affiché est validé au bout de 10 s (CHERCHEUR par défaut). LEFT revient au choix à tout moment. Le trésor s'annonce comme la balise `Beacon_M1`. Le chercheur traduit son RSSI en zone de proximité, l'affiche et bipe de plus en plus vite :

- FROID (0 à 25) : visage triste, un bip lent toutes les 3 s (440 Hz) ;
- TIÈDE (25 à 50) : visage endormi, un bip toutes les 1,2 s (660 Hz) ;
- CHAUD (50 à 75) : visage content, deux bips toutes les 500 ms (880 Hz) ;
- BRÛLANT (75 à 100) : visage amoureux, trois bips rapides toutes les 150 ms (1200 Hz).

Le RSSI est lissé par une moyenne exponentielle, et une hystérésis de 8 % évite de changer de zone sans cesse près d'un seuil.

**Matériel** : deux cartes, V1a, V1b ou V1c, ou une carte et la balise `Beacon_M1` d'une autre activité. Chaque carte demande la [pile radio](/docs/software/preparer/pile-radio).

**Ce qu'on observe** : le trésor affiche « TRÉSOR » et « À trouver ! ». Le chercheur affiche « CHERCHEUR » au démarrage, puis le nom de la zone, une jauge et un visage, et bipe ; il affiche « RECHERCHE... » tant qu'il n'entend pas le trésor, et le moniteur série écrit `Signal perdu` après 3 s sans annonce.

**En MicroPython** : [Chasse au trésor chaud-froid](/docs/software/micropython/projets/plusieurs/ble-hot-cold).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : CHOIX MODE en haut, TRÉSOR et CHERCHEUR, sélectionné avec une flèche sur une barre claire, puis H/B:choix, D:OK et le compte à rebours 6s](/img/software/arduino/activites/ble-hot-cold-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-hot-cold/ble-hot-cold.ino

```

<EssayerExemple id="activites/ble-hot-cold" source="sample" />

**Pour comprendre** : [Détecteur de proximité](/docs/software/arduino/explorer/radio/programmes/proximite).
