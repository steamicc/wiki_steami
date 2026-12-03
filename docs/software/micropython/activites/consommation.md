---
title: Consommation électrique
sidebar_position: 4
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore lightsleep -->

# Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (`BATTERY.current()`, classe `steami.Battery`, voir [Batterie](../capteurs/batterie)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, le courant est négatif. Installer le programme sur la carte (voir [Lancer un programme](./#lancer-un-programme)), redémarrer la carte, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Les textes de l'écran et de la console sont en français. Plusieurs programmes mesurent un autre état que celui annoncé, ce que le croquis Arduino corrige : leurs résultats sont à lire avec cette limite, rappelée sous chaque activité.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Consommation des LED {#battery-led}

Le programme mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le programme recommence. La console donne les écarts au témoin.

**Programme** : [battery/print_LED_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_LED_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation des LED](../../arduino/activites/consommation#battery-led).

## Consommation du buzzer {#battery-buzzer}

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Le son est produit à la main, en basculant la broche `SPEAKER`.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur la console.

Limite du programme : le bip est joué avant la mesure, pendant laquelle le buzzer se tait ; les 15 séries mesurent donc le repos. Le croquis Arduino joue le son pendant la mesure.

**Programme** : [battery/print_buzzer_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_buzzer_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du buzzer](../../arduino/activites/consommation#battery-buzzer).

## Consommation du capteur de distance {#battery-distance}

Le programme compare le courant moyen capteur de distance VL53L1X au repos (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le programme recommence.

Limite du programme : le capteur tourne pendant les deux séries, qui mesurent le même état. Le croquis Arduino arrête vraiment la mesure continue pour la série OFF.

**Programme** : [battery/print_distance_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_distance_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du capteur de distance](../../arduino/activites/consommation#battery-distance).

## Consommation de l'écran {#battery-screen}

Le programme mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le programme recommence.

**Programme** : [battery/print_screen_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_screen_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation de l'écran](../../arduino/activites/consommation#battery-screen).

## Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (BOTH), après 2 s de stabilisation.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le programme recommence.

Limite du programme : le capteur n'est lu qu'une fois, avant la stabilisation ; les quatre séries mesurent donc le même repos. Le croquis Arduino lit le capteur en boucle pendant les séries TEMP, HUM et BOTH.

**Programme** : [battery/print_temp_humidity_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_temp_humidity_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du capteur de température et d'humidité](../../arduino/activites/consommation#battery-temp-humidity).

## Consommation des annonces BLE {#battery-ble-mode}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`, suivie d'un sommeil léger (`machine.lightsleep()`).

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)).

**Ce qu'on observe** : l'écran affiche les trois moyennes.

Limite du programme : les tâches qui lancent les annonces ne tournent jamais, et les séries ADV ne mesurent que la radio allumée. Le croquis Arduino émet l'annonce pendant la série ; son sommeil léger, le mode Sleep du STM32, est moins profond que celui de `machine.lightsleep()`.

**Programme** : [battery/print_BLE_Mode_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_Mode_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation des annonces BLE](../../arduino/activites/consommation#battery-ble-mode).

## Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, radio au repos ; S, une écoute (scan actif) ; A, une annonce non connectable qui envoie une valeur aléatoire de 0 à 100. L'annonce porte le nom complet de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, puis une donnée fabricant de 2 octets.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en MicroPython ou en Arduino.

**Ce qu'on observe** : l'écran affiche le nom de la carte et les trois moyennes.

Limite du programme : les mesures sont prises avant le lancement de l'écoute et de l'annonce ; les colonnes S et A mesurent donc le repos. Le croquis Arduino les prend pendant l'écoute et pendant l'annonce.

**Programme** : [battery/print_BLE_scan_adv_consumption](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_scan_adv_consumption), avec [battery/pins.py](https://github.com/steamicc/micropython-steami-sample/blob/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/pins.py).

**En Arduino** : [Consommation du scan et des annonces BLE](../../arduino/activites/consommation#battery-ble-scan-adv).

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Le programme mesure le courant moyen pendant l'annonce et pendant l'attente du nom du client.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « No device ») et la distance. La console donne les moyennes. A et B changent de ligne dans la liste des clients.

Défauts du programme, corrigés dans le croquis Arduino : A ou B sans client, ou un client parti sans donner son nom, arrêtent le programme.

**Programme** : [battery/print_BLE_talk_consumption/peripheral](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/peripheral), avec son propre `pins.py`.

**En Arduino** : [Consommation d'une connexion BLE, côté périphérique](../../arduino/activites/consommation#battery-ble-talk-peripheral).

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure. Le programme mesure le courant moyen pendant les écoutes, pendant la connexion et pendant les lectures.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Bluetooth](./bluetooth)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. La console donne les moyennes.

Défauts du programme, corrigés dans le croquis Arduino : quand la liste raccourcit, le choix peut sortir de la liste et MENU arrête alors le programme ; une nouvelle série de mesures peut partir avant la fin de la précédente.

**Programme** : [battery/print_BLE_talk_consumption/central](https://github.com/steamicc/micropython-steami-sample/tree/3a7f8161f6ffbf1ab6bb5575cf3838d9c948d988/battery/print_BLE_talk_consumption/central), avec son propre `pins.py`.

**En Arduino** : [Consommation d'une connexion BLE, côté central](../../arduino/activites/consommation#battery-ble-talk-central).
