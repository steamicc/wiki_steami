---
title: La consommation du capteur de température et d'humidité
sidebar_position: 5
description: 'Le capteur au repos, puis lu sans pause.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation du capteur de température et d'humidité

Le croquis mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause : l'écart mesuré est un maximum.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Le capteur est d’abord laissé au repos : c’est le témoin, OFF. Le programme lit ensuite la température en boucle, puis l’humidité, puis les deux. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-environnement.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le croquis recommence. Un tour dure environ 25 s.

**En MicroPython** : [La consommation du capteur de température et d'humidité](/docs/software/micropython/parcours/consommation/environnement).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-temp-humidity/battery-temp-humidity.ino

```

<EssayerExemple id="activites/battery-temp-humidity" source="sample" />
