---
title: Consommation électrique
sidebar_position: 5
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore lightsleep activites -->

# Consommation électrique

Ces activités mesurent le courant que la carte tire de sa batterie, avec la jauge BQ27441 (`BATTERY.current()`, classe `steami.Battery`, voir [Batterie](../explorer/batterie.md)), pendant que la carte fait une chose précise : LED allumées, buzzer, capteur, écran, radio. Chaque activité compare un témoin, la carte au repos, aux autres cas.

Les mesures ne valent que sur batterie, câble USB débranché : avec l'USB, la jauge voit la charge et le courant est positif. En décharge, la jauge donne un courant négatif ; le programme change son signe et affiche une consommation positive. Installer le programme sur la carte (voir [Lancer un programme](../projets/index.md#lancer-un-programme)), redémarrer la carte, puis débrancher le câble USB et lire les résultats à l'écran. La jauge donne un entier en mA, moyenné sur environ une seconde : un petit écart, comme celui d'une LED, reste près du bruit de mesure.

Les textes de l'écran et de la console sont en français, avec quelques abréviations courantes (OFF, TEMP, HUM, ADV). Sans jauge de batterie (BQ27441 absente, erreur E10), le programme le dit sur la console et à l'écran au lieu de mesurer 0 mA, puis attend sans rien faire (RESET le relance). Chaque programme est accompagné d'un petit module d'affichage, `show_lines.py`, déposé avec lui.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Consommation des LED {#battery-led}

Le programme mesure le courant moyen (10 mesures, une par seconde, après 2 s de stabilisation) LED éteintes, puis avec la LED rouge, verte, bleue, les paires et les trois ensemble.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : les LED s'allument tour à tour ; l'écran affiche les 8 moyennes, puis le programme recommence 10 s plus tard. La console donne les écarts au témoin. Les LED sont éteintes à la fin de chaque essai et à l'arrêt du programme.

```python file=.external/micropython-steami-sample/examples/activites/battery-led/main.py

```

**Dossier** : <LienSample id="activites/battery-led" />.

**En Arduino** : [Consommation des LED](../../arduino/parcours/consommation.md#battery-led).

## Consommation du buzzer {#battery-buzzer}

Le programme mesure un témoin, buzzer muet, puis, pour 5 fréquences (de 200 à 4000 Hz) et 3 durées (200, 500 et 1000 ms), le courant moyen et l'écart au témoin (10 mesures, une toutes les 0,5 s, après 2 s de stabilisation). Pendant tout un essai, le buzzer joue des bips de la durée choisie, séparés d'autant de silence ; `steami.tone()` joue le son avec un timer matériel sans bloquer, et le programme mesure pendant que le son joue, stabilisation comprise.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : une série de bips de hauteurs et de durées différentes ; chaque résultat reste 2 s à l'écran et part sur la console. Un seul passage dure environ 2 min 45.

```python file=.external/micropython-steami-sample/examples/activites/battery-buzzer/main.py

```

**Dossier** : <LienSample id="activites/battery-buzzer" />.

**En Arduino** : [Consommation du buzzer](../../arduino/parcours/consommation.md#battery-buzzer).

## Consommation du capteur de distance {#battery-distance}

Le programme compare le courant moyen capteur de distance VL53L1X arrêté (OFF) et en mesure (ON), 10 mesures chacune, une par seconde.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c.

**Ce qu'on observe** : l'écran affiche les deux moyennes, l'écart et la distance lue, puis le programme recommence ; un tour dure environ 26 s. La série OFF arrête vraiment la mesure continue du capteur (`stop_ranging()`) ; la série ON lit la distance à chaque mesure du courant.

```python file=.external/micropython-steami-sample/examples/activites/battery-distance/main.py

```

**Dossier** : <LienSample id="activites/battery-distance" />.

**En Arduino** : [Consommation du capteur de distance](../../arduino/parcours/consommation.md#battery-distance).

## Consommation de l'écran {#battery-screen}

Le programme mesure le courant moyen avec l'écran vide (noir), avec un texte centré, puis tout blanc (10 mesures chacune, une par seconde, après 2 s de stabilisation). L'écran reste allumé dans les trois cas.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Sur l'écran OLED de la V1a et de la V1b, un pixel noir est éteint : l'écart entre vide et blanc est net. Sur l'écran rétroéclairé de la V1c, la couleur change peu la consommation.

**Ce qu'on observe** : l'écran passe par les trois états, affiche les trois moyennes, puis le programme recommence 15 s plus tard.

```python file=.external/micropython-steami-sample/examples/activites/battery-screen/main.py

```

**Dossier** : <LienSample id="activites/battery-screen" />.

**En Arduino** : [Consommation de l'écran](../../arduino/parcours/consommation.md#battery-screen).

## Consommation du capteur de température et d'humidité {#battery-temp-humidity}

Le programme mesure le courant moyen (5 mesures, une toutes les 0,5 s) capteur au repos (OFF), puis en lisant la température (TEMP), l'humidité (HUM) et les deux (T+H), après 2 s de stabilisation.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c. Température et humidité viennent de la même puce : le WSEN-HIDS sur une V1a ou une V1b, le BME280 sur une V1c.

**Ce qu'on observe** : l'écran affiche les moyennes et les dernières valeurs lues, puis le programme recommence ; un tour dure environ 25 s. Pendant les séries TEMP, HUM et T+H, le capteur est lu en boucle, sans pause, de la stabilisation à la dernière mesure.

```python file=.external/micropython-steami-sample/examples/activites/battery-temp-humidity/main.py

```

**Dossier** : <LienSample id="activites/battery-temp-humidity" />.

**En Arduino** : [Consommation du capteur de température et d'humidité](../../arduino/parcours/consommation.md#battery-temp-humidity).

## Consommation des annonces BLE {#battery-ble-mode}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s, après 1 s de stabilisation) dans trois cas : T, le témoin, radio allumée mais sans annonce ; ADV R, une annonce Bluetooth rapide, toutes les 100 ms, sous le nom `STM32WB55_FAST` ; ADV L, une annonce lente, toutes les secondes, sous le nom `STM32WB55_SLOW`. Chaque annonce, non connectable, porte une valeur aléatoire (0 à 255) en donnée fabricant, sur 2 octets petit-boutistes sans identifiant de fabricant.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)).

**Ce qu'on observe** : l'écran affiche les trois moyennes, puis la série recommence 5 s plus tard. Les annonces tournent pendant les mesures et s'arrêtent à la fin de chaque série : chaque mesure commence sans l'annonce précédente.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-mode/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-mode" />.

**En Arduino** : [Consommation des annonces BLE](../../arduino/parcours/consommation.md#battery-ble-mode).

## Consommation du scan et des annonces BLE {#battery-ble-scan-adv}

Le programme mesure en boucle le courant moyen (10 mesures, une toutes les 0,5 s) dans trois cas : T, le témoin, sans scan ni annonce ; S, une écoute (scan actif), qui écrit sur la console la valeur reçue des autres cartes `STeaMi-xxxx` ; A, une annonce non connectable, toutes les 150 ms, qui envoie une valeur aléatoire de 0 à 100. S et A commencent par 2 s de stabilisation. L'annonce porte le nom complet de la carte, `STeaMi-` suivi des 2 derniers octets de son adresse, puis une donnée fabricant de 2 octets.

**Matériel** : une carte avec sa batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). Pour que l'écoute reçoive quelque chose, d'autres cartes qui font tourner cette activité, en MicroPython ou en Arduino.

**Ce qu'on observe** : l'écran affiche le nom de la carte et les trois moyennes, puis la série recommence 5 s plus tard. L'écoute et l'annonce tournent pendant les mesures et s'arrêtent à la fin de la série : S et A sont bien prises pendant l'écoute et pendant l'annonce.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-scan-adv/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-scan-adv" />.

**En Arduino** : [Consommation du scan et des annonces BLE](../../arduino/parcours/consommation.md#battery-ble-scan-adv).

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Le programme mesure le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « Aucun appareil ») et la distance. La console donne les moyennes. Un seul central se connecte à la fois : la liste des clients compte au plus un nom, A et B ne font que changer de ligne dans cette liste, et MENU ne fait rien.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-talk-peripheral/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-talk-peripheral" />.

**En Arduino** : [Consommation d'une connexion BLE, côté périphérique](../../arduino/parcours/consommation.md#battery-ble-talk-peripheral).

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure. Le programme mesure le courant moyen (une mesure toutes les 0,25 s) pendant chaque scan (1 s), pendant la connexion (5 s) et, une fois connecté, pendant chaque seconde de lecture. Une série ne démarre pas tant que la précédente du même nom n'est pas terminée.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](../explorer/radio/programmes.md)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. La console donne les moyennes.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-talk-central/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-talk-central" />.

**En Arduino** : [Consommation d'une connexion BLE, côté central](../../arduino/parcours/consommation.md#battery-ble-talk-central).
