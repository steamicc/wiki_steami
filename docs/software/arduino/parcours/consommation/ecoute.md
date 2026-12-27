---
title: La consommation de l'écoute et des annonces
sidebar_position: 7
description: "Le courant pendant l'écoute, puis pendant une annonce."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# La consommation de l'écoute et des annonces

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, pendant une écoute (scan actif), arrêtée à la fin de la série ; A, pendant une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, puis une donnée fabricant de 2 octets, comme en MicroPython.

Le croquis existe en deux versions, à lire dans cet ordre : la **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi, la **version complète** écrit tout avec STM32duinoBLE.

La mesure ne vaut que sur batterie, **câble USB débranché**. Envoyer le croquis, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/arduino/parcours/consommation)).

![Trois cas. T, le témoin : la carte n’écoute pas et n’annonce rien. S : elle écoute et reçoit les messages des autres cartes. A : elle envoie une annonce toutes les 150 millisecondes. L’écart est la moyenne du cas moins celle du témoin.](/img/diagrams/parcours-consommation-ecoute.svg)

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/arduino/explorer/radio/programmes)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en Arduino ou en MicroPython.

**Ce qu'on observe** : l'écran affiche le nom de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, et les trois moyennes. Pendant l'écoute, le moniteur série écrit la valeur reçue des autres cartes `STeaMi-`.

Comme dans le programme MicroPython, les colonnes S et A sont prises pendant l'écoute et pendant l'annonce.

**En MicroPython** : [La consommation de l'écoute et des annonces](/docs/software/micropython/parcours/consommation/ecoute).

**Version simplifiée**, avec `SteamiRadio` : même annonce : deux cartes, une par version, s'entendent pendant l'écoute. Pendant S, la radio écoute par fenêtres de 300 ms enchaînées au lieu d'un seul scan actif. Le nom `STeaMi-XXXX` vient de l'identifiant de la puce et reste le même d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv-radio/battery-ble-scan-adv-radio.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv/battery-ble-scan-adv.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv" source="sample" />
