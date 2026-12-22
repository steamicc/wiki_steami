---
title: Consommation électrique
sidebar_position: 5
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (classe `SteamiBattery`, voir [Batterie](../explorer/batterie.md)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, la jauge donne un courant négatif ; le croquis change son signe et affiche une consommation positive. Téléverser le croquis, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Le moniteur série donne aussi les résultats, quand le câble USB est branché. Les textes sont en français, comme dans les programmes MicroPython.

Les deux activités sur les annonces BLE existent en deux versions, à lire dans cet ordre. La **version simplifiée** utilise la classe `SteamiRadio` de la bibliothèque STeaMi (voir [Annonces et proximité](../explorer/radio/annonces-radio.md#bluetooth-entre-cartes)) : `SteamiRadio` fait le cycle radio et écrit les trames, et le croquis est plus court. La **version complète** écrit tout avec STM32duinoBLE et montre comment ça marche vraiment. Les mesures et les annonces sont les mêmes, aux petits écarts près indiqués sous chaque version : les deux versions se comprennent entre elles, et avec les programmes MicroPython et en blocs.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Consommation des LED {#battery-led}

Le croquis mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le croquis recommence 10 s plus tard. Le moniteur série donne les écarts au témoin.

**En MicroPython** : <LienSample id="activites/battery-led" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-led/battery-led.ino

```

<EssayerExemple id="activites/battery-led" source="sample" />

## Consommation du buzzer {#battery-buzzer}

Le croquis mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur le moniteur série. Un seul passage, d'environ 2 min 45.

Comme dans le programme MicroPython : `tone()` joue le son avec un timer, sans bloquer la mesure, qui a donc lieu pendant le bip.

**En MicroPython** : <LienSample id="activites/battery-buzzer" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-buzzer/battery-buzzer.ino

```

<EssayerExemple id="activites/battery-buzzer" source="sample" />

## Consommation du capteur de distance {#battery-distance}

Le croquis compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le croquis recommence. Un tour dure environ 26 s.

Comme dans le programme MicroPython : OFF arrête vraiment la mesure continue du capteur, et ON lit la distance à chaque mesure du courant.

**En MicroPython** : <LienSample id="activites/battery-distance" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-distance/battery-distance.ino

```

<EssayerExemple id="activites/battery-distance" source="sample" />

## Consommation de l'écran {#battery-screen}

Le croquis mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le croquis recommence 15 s plus tard.

**En MicroPython** : <LienSample id="activites/battery-screen" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-screen/battery-screen.ino

```

<EssayerExemple id="activites/battery-screen" source="sample" />

## Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le croquis mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause : l'écart mesuré est un maximum.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le croquis recommence. Un tour dure environ 25 s.

**En MicroPython** : <LienSample id="activites/battery-temp-humidity" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-temp-humidity/battery-temp-humidity.ino

```

<EssayerExemple id="activites/battery-temp-humidity" source="sample" />

## Consommation des annonces BLE {#battery-ble-mode}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio allumée mais sans annonce ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`. Chaque annonce, non connectable, dure 10 s, plus longtemps que la série (environ 6 s), s'arrête à la fin de la série et porte une valeur aléatoire de 0 à 255.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). Une application comme nRF Connect, sur un téléphone, voit passer les deux annonces.

**Ce qu'on observe** : l'écran affiche les trois moyennes.

L'annonce est émise pendant la série, comme dans le programme MicroPython.

**En MicroPython** : <LienSample id="activites/battery-ble-mode" />.

**Version simplifiée**, avec `SteamiRadio` : même annonce. Elle dure jusqu'à la fin de sa série, sans la limite de 10 s, et les trois moyennes s'écrivent en bas de l'écran.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode-radio/battery-ble-mode-radio.ino

```

<EssayerExemple id="activites/battery-ble-mode-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode/battery-ble-mode.ino

```

<EssayerExemple id="activites/battery-ble-mode" source="sample" />

## Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, pendant une écoute (scan actif), arrêtée à la fin de la série ; A, pendant une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, puis une donnée fabricant de 2 octets, comme en MicroPython.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en Arduino ou en MicroPython.

**Ce qu'on observe** : l'écran affiche le nom de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, et les trois moyennes. Pendant l'écoute, le moniteur série écrit la valeur reçue des autres cartes `STeaMi-`.

Comme dans le programme MicroPython, les colonnes S et A sont prises pendant l'écoute et pendant l'annonce.

**En MicroPython** : <LienSample id="activites/battery-ble-scan-adv" />.

**Version simplifiée**, avec `SteamiRadio` : même annonce : deux cartes, une par version, s'entendent pendant l'écoute. Pendant S, la radio écoute par fenêtres de 300 ms enchaînées au lieu d'un seul scan actif. Le nom `STeaMi-XXXX` vient de l'identifiant de la puce et reste le même d'un démarrage à l'autre.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv-radio/battery-ble-scan-adv-radio.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv-radio" source="sample" />

**Version complète**, avec STM32duinoBLE :

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv/battery-ble-scan-adv.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv" source="sample" />

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce toutes les 250 ms avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Un seul central se connecte à la fois.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « Aucun appareil ») et la distance. Le moniteur série donne le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s. A et B changent de ligne dans la liste des clients ; MENU ne fait rien.

Comme dans le programme MicroPython : A ou B sans client, ou un client parti sans donner son nom, ne font rien.

**En MicroPython** : <LienSample id="activites/battery-ble-talk-peripheral" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-peripheral/battery-ble-talk-peripheral.ino

```

<EssayerExemple id="activites/battery-ble-talk-peripheral" source="sample" />

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle (écoutes de 1 s) les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le programme MicroPython peripheral.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. Le moniteur série donne le courant moyen (une mesure toutes les 0,25 s) pendant chaque écoute, pendant la connexion (5 s) et, connectée, pendant chaque seconde de lecture. La connexion et la découverte des services bloquent le croquis : la série « Connexion » ne lit le courant qu'avant et après elles.

Comme dans le programme MicroPython : le choix du menu reste dans la liste quand elle raccourcit, et une nouvelle série de mesures ne part pas avant la fin de la précédente.

**En MicroPython** : <LienSample id="activites/battery-ble-talk-central" />.

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-central/battery-ble-talk-central.ino

```

<EssayerExemple id="activites/battery-ble-talk-central" source="sample" />
