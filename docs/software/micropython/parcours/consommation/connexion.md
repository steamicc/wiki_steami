---
title: La consommation d'une connexion Bluetooth
sidebar_position: 8
description: 'Deux cartes connectées, chacune mesure.'
---

<!-- cspell:ignore activites projets -->

# La consommation d'une connexion Bluetooth

Deux cartes connectées par Bluetooth mesurent chacune leur courant : le périphérique annonce et donne une distance, le central s'y connecte et la lit. Chaque côté a son programme.

La mesure ne vaut que sur batterie, **câble USB débranché**. Installer le programme sur la carte, la redémarrer, débrancher le câble, puis lire l'écran (voir [Consommation électrique](/docs/software/micropython/parcours/consommation)).

![À gauche, le périphérique mesure une distance et s’annonce. À droite, le central se connecte, écrit son nom, puis lit la distance chaque seconde. Le périphérique mesure son courant pendant l’annonce et pendant l’attente ; le central, pendant la recherche, la connexion et la lecture.](/img/diagrams/parcours-consommation-connexion.svg)

## Consommation d'une connexion BLE, côté périphérique {#battery-ble-talk-peripheral}

La carte, nommée `STeaMi-` suivi des 2 derniers octets de son adresse, s'annonce avec un service Environmental Sensing (0x181A) à deux caractéristiques : 0x2A6E, la distance du capteur VL53L1X en mm, mise à jour chaque seconde (lecture et notification), et `12345678-1234-5678-1234-56789abcdef0`, où le central écrit son nom. Le programme mesure le courant moyen pendant l'annonce (0,25 s) et pendant l'attente du nom du client (1 s), une mesure toutes les 0,25 s.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté central](#battery-ble-talk-central), ou le croquis Arduino central.

**Ce qu'on observe** : l'écran montre le nom de la carte, le client connecté (ou « Aucun appareil ») et la distance. La console donne les moyennes. Un seul central se connecte à la fois : la liste des clients compte au plus un nom, A et B ne font que changer de ligne dans cette liste, et MENU ne fait rien.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-talk-peripheral/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-talk-peripheral" />.

**En Arduino** : [Consommation d'une connexion BLE, côté périphérique](/docs/software/arduino/parcours/consommation/connexion#battery-ble-talk-peripheral).

## Consommation d'une connexion BLE, côté central {#battery-ble-talk-central}

La carte, nommée `Client-` suivi des 2 derniers octets de son adresse, cherche en boucle les cartes `STeaMi-` et les liste dans un menu. Connectée, elle écrit son nom chez le périphérique, puis lit chaque seconde la distance qu'il mesure. Le programme mesure le courant moyen (une mesure toutes les 0,25 s) pendant chaque scan (1 s), pendant la connexion (5 s) et, une fois connecté, pendant chaque seconde de lecture. Une série ne démarre pas tant que la précédente du même nom n'est pas terminée.

**Matériel** : deux cartes avec leur batterie, V1a, V1b ou V1c, et la pile radio (voir [Programmes Bluetooth](/docs/software/micropython/explorer/radio/programmes)). L'autre carte fait tourner [Consommation d'une connexion BLE, côté périphérique](#battery-ble-talk-peripheral), ou le croquis Arduino périphérique.

**Ce qu'on observe** : A descend dans la liste des cartes trouvées, B remonte, MENU se connecte à la carte choisie ; connectée, l'écran affiche la distance lue, et MENU se déconnecte et relance la recherche. La console donne les moyennes.

```python file=.external/micropython-steami-sample/examples/activites/battery-ble-talk-central/main.py

```

**Dossier** : <LienSample id="activites/battery-ble-talk-central" />.

**En Arduino** : [Consommation d'une connexion BLE, côté central](/docs/software/arduino/parcours/consommation/connexion#battery-ble-talk-central).
