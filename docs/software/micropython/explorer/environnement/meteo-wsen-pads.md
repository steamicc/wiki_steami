---
title: Suivre le temps qu'il fait (V1a, V1b)
sidebar_position: 4
description: 'La température et la pression du WSEN-PADS, enregistrées toutes les 5 secondes.'
---

<!-- cspell:ignore activites projets -->

# Suivre le temps qu'il fait (V1a, V1b)

![Un nuage passe devant le soleil derrière la fenêtre ; un personnage trace une courbe qui descend](/img/software/explorer/environnement-meteo-banniere.webp)

Cet exemple combine le capteur et le [fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb) de la carte, celui du lecteur **STEAMI** : il enregistre la température et la pression toutes les 5 secondes dans un fichier CSV. Il faut une V1a ou une V1b pour le WSEN-PADS. L’enregistrement demande aussi un pont DAPLink qui répond sur le bus I²C interne, dont la compatibilité avec cet exemple reste à vérifier sur ces deux révisions (voir [Exemples DAPLINK_FLASH](/docs/software/micropython/reference/exemples/daplink-flash)).

:::warning

Ce programme **modifie la carte** : il nomme `WSTATION.CSV` le fichier du disque USB, quel que soit son nom d'avant, et y ajoute ses lignes à la suite de celles qui existent. Il ne l'efface jamais : à chaque lancement, il ajoute des lignes, et un nouveau lancement continue le même fichier. Pour repartir d'un fichier vide, voir **Garder les mesures**, sous le programme.

:::

**Si un composant manque** : sur une V1c, l'exemple s'arrête sur l'erreur `WSENPADSDeviceNotFound` avant de toucher au fichier : rien n'est écrit. Si le pont DAPLink ne répond pas, le programme s'arrête sur une `OSError`, là aussi avant d'écrire ; s'il se dit occupé, cet arrêt peut prendre jusqu'à 30 secondes.

```python file=.external/micropython-steami-sample/examples/wsen-pads/weather-station/main.py confirm="Renomme WSTATION.CSV le fichier du disque USB, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent. Sur une V1c, sans WSEN-PADS, le programme s'arrête avant de toucher au fichier"

```

**Dossier** : <LienSample id="wsen-pads/weather-station" />.

## Essayer

[![Le fichier WSTATION.CSV après un premier relevé, puis après un nouveau lancement : les nouvelles lignes suivent les anciennes](/img/diagrams/environnement-meteo-wsen-pads.svg)](pathname:///img/diagrams/environnement-meteo-wsen-pads.svg)

1. Lancer le programme : toutes les 5 secondes environ, la console écrit une ligne de la forme `P : 1008.423 hPa  T : 24.31 °C`. La mesure s'ajoute aussi au fichier **WSTATION.CSV**, sous la forme `24.3;1008.4`.
2. Monter un étage avec la carte : la pression baisse d'environ 0,4 hPa.
3. Cliquer sur **Arrêter**, puis relancer : les nouvelles lignes suivent les anciennes, sans nouvelle ligne de titres.
4. Ouvrir le fichier sur l'ordinateur, en suivant **Garder les mesures**, plus bas.

## Comment ça marche

Le programme prépare le capteur et le fichier, puis ajoute une ligne toutes les 5 secondes.

1. **Le capteur.** La création du pilote vérifie le WSEN-PADS ; sur une V1c, l'exemple s'arrête là. Le programme crée ensuite le pont DAPLink (`DaplinkBridge`) et le fichier (`DaplinkFlash`), sur le bus I²C interne, `Steami.i2c()`, puis `set_continuous(odr=ODR_10_HZ)` met le capteur en mesure continue.
2. **Le nom.** `set_filename("WSTATION", "CSV")` nomme le fichier **WSTATION.CSV**, sans effacer son contenu.
3. **Le fichier vide.** `read_sector(0)` lit le premier secteur du fichier, en octets bruts : un fichier vide commence par l'octet `0xFF`. Si la lecture échoue (`OSError`), le programme prend le fichier pour vide.
4. **L'en-tête.** Seulement si le fichier est vide, `write_line("temperature;pression")` écrit les noms des deux colonnes.

Ensuite, toutes les 5 secondes, la boucle lit la pression avec `pressure_hpa()` et la température avec `temperature()`, les écrit sur la console, puis `write_line()` ajoute au fichier une ligne avec la température et la pression, arrondies à une décimale par `format()` et séparées par un point-virgule. Une écriture qui échoue lève une `OSError`, qui arrête le programme. Au moment de la première lecture, le capteur mesure déjà depuis plus d'une demi-seconde : la première ligne ne risque pas de valoir 0 hPa.

**Garder les mesures** : le programme ne s'arrête pas de lui-même. Pour repartir d'un fichier vide, appeler une fois `fichier.clear_flash()` dans une copie du programme, puis `fichier.read_sector(0)`, qui attend la fin de l'effacement. Le lecteur **STEAMI** montre le fichier tel qu'il était au démarrage du DAPLink : pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton **Reset** ne suffit pas (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)). Lancé depuis cette page, le programme n'est pas enregistré sur la carte : au rebranchement, il ne repart pas.

Le fichier s'ouvre avec un éditeur de texte ou un tableur. Il contient une mesure par ligne, la température en °C puis la pression en hPa, séparées par un point-virgule :

```text
temperature;pression
24.3;1008.4
24.3;1008.5
24.4;1008.4
```

Les valeurs de cet extrait sont données pour l'exemple. Le fichier n'a pas de colonne de temps : les lignes sont espacées d'un peu plus de 5 secondes. Les nombres utilisent le point comme séparateur décimal : selon les réglages régionaux, le tableur peut demander de le préciser.

**Différence avec Arduino** : le croquis Arduino de la page [Suivre le temps qu'il fait (V1a, V1b)](/docs/software/arduino/explorer/environnement/meteo-wsen-pads) écrit les mêmes titres, mais il efface le fichier à chaque démarrage tant que son réglage `ERASE_ON_START` vaut `true` (sa valeur par défaut). Ici, le fichier n'est jamais effacé.
