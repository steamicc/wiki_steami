---
title: Relevé de thermomètres Xiaomi
sidebar_position: 4
description: "La courbe des mesures d'un thermomètre du commerce, reçues par Bluetooth."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets thermo pvvx -->

# Relevé de thermomètres Xiaomi

![Des petits capteurs près d'une étagère et d'un radiateur envoient leurs mesures ; un personnage trace la courbe](/img/software/explorer/radio-thermometres-banniere.webp)

Des thermomètres du commerce annoncent leurs mesures en Bluetooth. Ce programme les écoute et trace leur courbe sur l'écran.

La carte écoute les thermo-hygromètres Xiaomi LYWSD03MMC à portée. Pour le capteur choisi, l'écran montre la courbe d'une grandeur, son minimum et son maximum et la dernière valeur. Le décodage des trames est dans le module `xiaomi_ble.py` du dossier du programme.

**Matériel** : une carte, V1a, V1b ou V1c, et un ou plusieurs thermomètres Xiaomi LYWSD03MMC avec le micrologiciel [pvvx](https://github.com/pvvx/ATC_MiThermometer), dans l'un de ses formats : « custom » (pvvx), « atc1441 » ou BTHome v2 non chiffré. Le micrologiciel Xiaomi d'origine chiffre ses données : il est ignoré.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 19.50 < et > 19.50 pour les températures minimale et maximale, T: 19.50C et 11s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : 1/1 et le nom ATC_19B774 en haut, une courbe plate entre deux lignes, puis 15.22 < et > 15.22 pour les températures minimale et maximale, T: 15.22C et 6s en bas](/img/software/micropython/activites/ble-thermometer-scanner-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/ble-thermometer-scanner/main.py

```

**Dossier** : <LienSample id="activites/ble-thermometer-scanner" />.

## Essayer

[![La carte entend deux thermomètres et trace la courbe de l'un d'eux ; A change de thermomètre, B passe de la température à l'humidité, à la tension puis à la charge de la pile](/img/diagrams/radio-thermometres.svg)](pathname:///img/diagrams/radio-thermometres.svg)

1. Lancer le programme près d'un thermomètre : l'écran affiche « Recherche... », puis « 1/1 », le nom du thermomètre et sa température. La console écrit chaque mesure reçue.
2. Appuyer quatre fois sur le bouton B : la dernière valeur passe de la température (`T`) à l'humidité (`H`), à la tension de la pile (`B`, en V), à sa charge (`B`, en %), puis revient à la température. Tenir le bouton ne fait qu'un seul pas.
3. Tenir le thermomètre dans la main quelques minutes : la ligne, plate au début, devient une courbe qui monte, et le maximum, à droite du signe `>`, augmente.
4. Avec un deuxième thermomètre à portée, l'écran affiche « 1/2 » : appuyer sur le bouton A pour voir l'autre.

**En Arduino** : [Relevé de thermomètres Xiaomi](/docs/software/arduino/explorer/radio/programmes/thermometres).
