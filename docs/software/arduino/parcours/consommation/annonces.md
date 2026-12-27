---
title: La consommation des annonces Bluetooth
sidebar_position: 6
description: 'Une annonce toutes les 100 ms, puis toutes les secondes.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation des annonces Bluetooth

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio allumée mais sans annonce ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`. Chaque annonce, non connectable, dure 10 s, plus longtemps que la série (environ 6 s), s'arrête à la fin de la série et porte une valeur aléatoire de 0 à 255.

Le croquis existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Trois lignes de temps de deux secondes. Témoin : la radio est allumée, sans annonce. Annonce rapide : une annonce toutes les 100 millisecondes. Annonce lente : une annonce par seconde, soit dix fois moins. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-annonces.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)). Une application comme nRF Connect, sur un téléphone, voit passer les deux annonces.

**Ce qu'on observe** : l'écran affiche les trois moyennes. L'annonce est émise pendant la série de mesures.

**En MicroPython** : [La consommation des annonces Bluetooth](/docs/software/micropython/parcours/consommation/annonces).

**Version simplifiée**, avec `SteamiRadio` : même annonce. Elle dure jusqu'à la fin de sa série, sans la limite de 10 s, et les trois moyennes s'écrivent en bas de l'écran.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode-radio/battery-ble-mode-radio.ino

```

<EssayerExemple id="activites/battery-ble-mode-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode/battery-ble-mode.ino

```

<EssayerExemple id="activites/battery-ble-mode" source="sample" />
