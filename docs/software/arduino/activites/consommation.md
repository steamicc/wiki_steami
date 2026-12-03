---
title: Consommation électrique
sidebar_position: 4
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites lightsleep -->

# Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (classe `SteamiBattery`, voir [Batterie](../capteurs/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif. Téléverser le croquis, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Le moniteur série donne aussi les résultats, quand le câble USB est branché. Les textes sont en français, comme dans les programmes MicroPython.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Consommation des LED {#battery-led}

Le croquis mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le croquis recommence 10 s plus tard. Le moniteur série donne les écarts au témoin.

**En MicroPython** : [battery/print_LED_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_LED_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-led/battery-led.ino

```

<EssayerExemple id="activites/battery-led" source="sample" />

## Consommation du buzzer {#battery-buzzer}

Le croquis mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur le moniteur série. Un seul passage, d'environ 2 min 45.

Écart avec le programme MicroPython : le programme MicroPython jouait son bip avant la mesure et ne mesurait donc que le repos ; `tone()` joue le son avec un timer, sans bloquer la mesure.

**En MicroPython** : [battery/print_buzzer_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_buzzer_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-buzzer/battery-buzzer.ino

```

<EssayerExemple id="activites/battery-buzzer" source="sample" />

## Consommation du capteur de distance {#battery-distance}

Le croquis compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le croquis recommence. Un tour dure environ 26 s.

Écart avec le programme MicroPython : OFF arrête vraiment la mesure continue du capteur, et ON lit la distance à chaque mesure du courant ; le programme MicroPython laissait le capteur tourner, et ses deux séries mesuraient le même état.

**En MicroPython** : [battery/print_distance_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_distance_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-distance/battery-distance.ino

```

<EssayerExemple id="activites/battery-distance" source="sample" />

## Consommation de l'écran {#battery-screen}

Le croquis mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le croquis recommence 15 s plus tard.

**En MicroPython** : [battery/print_screen_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_screen_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-screen/battery-screen.ino

```

<EssayerExemple id="activites/battery-screen" source="sample" />

## Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le croquis mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (BOTH), après 2 s de stabilisation. Pendant les séries TEMP, HUM et BOTH, le capteur est lu en boucle, sans pause : l'écart mesuré est un maximum.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le croquis recommence. Un tour dure environ 25 s.

Écart avec le programme MicroPython : le programme MicroPython lisait le capteur une seule fois, avant la stabilisation, et ses quatre séries mesuraient le même repos.

**En MicroPython** : [battery/print_temp_humidity_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_temp_humidity_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-temp-humidity/battery-temp-humidity.ino

```

<EssayerExemple id="activites/battery-temp-humidity" source="sample" />

## Consommation des annonces BLE {#battery-ble-mode}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio au repos ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`, suivie d'une seconde de sommeil léger. Chaque annonce, non connectable, dure 5 s et porte une valeur aléatoire de 0 à 255.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). Une application comme nRF Connect, sur un téléphone, voit passer les deux annonces.

**Ce qu'on observe** : l'écran affiche les trois moyennes.

Écarts avec le programme MicroPython : les tâches qui lançaient les annonces ne tournaient jamais, et ses séries ADV ne mesuraient que la radio allumée ; ici, l'annonce est émise pendant la série. Le sommeil léger est le mode Sleep du STM32, moins profond que le mode Stop de `machine.lightsleep()` : l'écart mesuré sera plus faible qu'en MicroPython.

**En MicroPython** : [battery/print_BLE_Mode_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_Mode_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-mode/battery-ble-mode.ino

```

<EssayerExemple id="activites/battery-ble-mode" source="sample" />

## Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le croquis mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, pendant une écoute (scan actif) de 20 s ; A, pendant une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, puis une donnée fabricant de 2 octets, comme en MicroPython.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en Arduino ou en MicroPython.

**Ce qu'on observe** : l'écran affiche le nom de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, et les trois moyennes. Pendant l'écoute, le moniteur série écrit la valeur reçue des autres cartes `STeaMi-`.

Écart avec le programme MicroPython : le programme MicroPython mesurait avant de lancer l'écoute et l'annonce, et ses colonnes S et A mesuraient le repos ; ici, elles sont prises pendant l'écoute et pendant l'annonce.

**En MicroPython** : [battery/print_BLE_scan_adv_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_scan_adv_consumption).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-scan-adv/battery-ble-scan-adv.ino

```

<EssayerExemple id="activites/battery-ble-scan-adv" source="sample" />

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce toutes les 250 ms avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Un seul central se connecte à la fois.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le programme MicroPython central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « No device ») et la distance. Le moniteur série donne le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s. A et B changent de ligne dans la liste des clients ; MENU ne fait rien.

Écarts avec le programme MicroPython : A ou B sans client, ou un client parti sans donner son nom, arrêtaient le programme MicroPython.

**En MicroPython** : [battery/print_BLE_talk_consumption/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/peripheral).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-peripheral/battery-ble-talk-peripheral.ino

```

<EssayerExemple id="activites/battery-ble-talk-peripheral" source="sample" />

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle (écoutes de 1 s) les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le programme MicroPython peripheral.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. Le moniteur série donne le courant moyen (une mesure toutes les 0,25 s) pendant chaque écoute, pendant la connexion (5 s) et, connectée, pendant chaque seconde de lecture. La connexion et la découverte des services bloquent le croquis : la série « Connexion » ne lit le courant qu'avant et après elles.

Écarts avec le programme MicroPython : le choix du menu reste dans la liste quand elle raccourcit (MENU arrêtait alors le programme MicroPython), et une nouvelle série de mesures ne part plus avant la fin de la précédente.

**En MicroPython** : [battery/print_BLE_talk_consumption/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/central).

```cpp file=.external/arduino-steami-sample/examples/activites/battery-ble-talk-central/battery-ble-talk-central.ino

```

<EssayerExemple id="activites/battery-ble-talk-central" source="sample" />
