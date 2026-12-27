---
title: La consommation du capteur de température et d'humidité
sidebar_position: 5
description: 'Le capteur au repos, puis lu sans pause.'
---

<!-- cspell:ignore activites projets -->

# La consommation du capteur de température et d'humidité

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![Le capteur est d’abord laissé au repos : c’est le témoin, OFF. Le programme lit ensuite la température en boucle, puis l’humidité, puis les deux. L’écart est la moyenne du cas moins la moyenne du témoin.](/img/diagrams/parcours-consommation-environnement.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le programme recommence ; un tour dure environ 25 s. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause, de la stabilisation à la dernière mesure.

```python file=.external/micropython-steami-sample/examples/activites/battery-temp-humidity/main.py

```

**Dossier** : <LienSample id="activites/battery-temp-humidity" />.

**En Arduino** : [La consommation du capteur de température et d'humidité](/docs/software/arduino/parcours/consommation/environnement).
