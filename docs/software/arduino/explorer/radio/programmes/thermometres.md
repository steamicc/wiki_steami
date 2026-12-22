---
title: Relevé de thermomètres Xiaomi
sidebar_position: 4
description: "La courbe des mesures d'un thermomètre du commerce, reçues par Bluetooth."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets thermo pvvx -->

# Relevé de thermomètres Xiaomi

Des thermomètres du commerce annoncent leurs mesures en Bluetooth. Ce croquis les écoute et trace leur courbe sur l'écran.

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée : jusqu'à 8 capteurs et 100 mesures chacun. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum, la dernière valeur et le temps écoulé depuis le démarrage. Le décodage des trames est dans les fichiers `xiaomi_ble.h` et `xiaomi_ble.cpp` du [dossier du croquis](https://github.com/steamicc/arduino-steami-sample/tree/main/examples/activites/ble-thermometer-scanner).

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**Ce qu'on observe** : « Recherche... » tant qu'aucun thermomètre n'est entendu, puis la courbe. A change de capteur, B change de grandeur : température, humidité, tension de la pile, pile en %. Le moniteur série écrit chaque mesure reçue.

Un appui tenu sur A ou B ne fait pas défiler toutes les 100 ms ; un appui fait un pas.

**En MicroPython** : [Relevé de thermomètres Xiaomi](/docs/software/micropython/explorer/radio/programmes/thermometres).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 21.08 < et > 21.08 pour les températures minimale et maximale, T: 21.08C et 6s en bas](/img/software/arduino/activites/ble-thermometer-scanner-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/ble-thermometer-scanner/ble-thermometer-scanner.ino

```

<EssayerExemple id="activites/ble-thermometer-scanner" source="sample" />
