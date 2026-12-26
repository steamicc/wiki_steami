---
title: Enregistrer le champ magnétique
sidebar_position: 5
description: 'Une mesure par seconde, pendant une minute, dans le fichier du disque USB.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets sqrtf -->

# Enregistrer le champ magnétique

![Un personnage agite un aimant devant un grand chronomètre ; un autre trace la courbe sur un rouleau de papier](/img/software/explorer/boussole-journal-banniere.webp)

Ce croquis mesure le champ magnétique chaque seconde pendant une minute et note les mesures dans un fichier du disque USB, à ouvrir ensuite avec un tableur.

**Matériel** : la carte et un aimant.

```cpp file=.external/arduino-steami-sample/examples/lis2mdl/field-logger/field-logger.ino

```

<EssayerExemple
  id="lis2mdl/field-logger"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en LIS2MDL.CSV, puis y ajoute une ligne de titres et une ligne par seconde pendant 60 secondes dans la mémoire flash externe, à chaque démarrage du programme. Les lignes déjà écrites restent."
/>

## Essayer

[![Approcher un aimant de la carte, puis l'éloigner ; la carte note une ligne chaque seconde ; dans un tableur, la courbe de l'intensité monte pendant que l'aimant est proche](/img/diagrams/boussole-journal.svg)](pathname:///img/diagrams/boussole-journal.svg)

1. Téléverser le croquis : le moniteur série écrit la ligne de titres `secondes,x_ut,y_ut,z_ut,norme_ut,temperature_c`, puis une ligne par seconde environ. Ses six nombres sont les secondes depuis le début de l'enregistrement, le champ sur x, y et z en µT, son intensité en µT et la température du capteur en °C.
2. Poser la carte et ne plus la bouger. Au bout d'une vingtaine de secondes, en approcher un aimant sans la toucher, puis l'éloigner : l'intensité `norme_ut`, la cinquième valeur de la ligne, change nettement, puis revient à sa valeur de départ.
3. Attendre 60 secondes : le moniteur série écrit `Enregistrement terminé.` et `Le fichier CSV est disponible sur le disque USB du DAPLink.`, puis plus rien.
4. Débrancher la carte, la rebrancher, puis ouvrir **LIS2MDL.CSV** sur le lecteur **STEAMI** avec un tableur : il contient les mêmes lignes. Tracer `norme_ut` en fonction de `secondes` pour voir le passage de l'aimant.

## Comment ça marche

Le programme crée trois pilotes sur le [bus I²C interne](/docs/software/arduino/explorer/broches/i2c#le-bus-ic-interne) : celui du LIS2MDL, le pont vers le DAPLink, `SteamiDaplinkBridge`, et le pilote du fichier, `SteamiDaplinkFlash`, qui passe par ce pont (voir [Exemples DAPLINK_FLASH](/docs/software/arduino/reference/exemples/daplink-flash)). Si le DAPLink ne répond pas, il écrit `Pont DAPLink introuvable.` et s'arrête.

Dans `setup()`, `setFilename("LIS2MDL", "CSV")` nomme le fichier **LIS2MDL.CSV**, à chaque démarrage. Le disque USB n'a qu'un fichier : contrairement à [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger), qui garde un nom déjà donné, cet exemple renomme le fichier, sans effacer les lignes qu'il contient. Si le nommage échoue, le programme écrit `Nommage du fichier impossible.` et s'arrête. Il ajoute ensuite la ligne de titres au fichier, elle aussi à chaque démarrage : dans le fichier, chaque série commence par elle.

Dans `loop()`, le programme lit le champ, calcule son intensité à partir de cette même mesure (la racine carrée de la somme des carrés de x, y et z, avec `sqrtf()`), lit la température, écrit ces nombres avec `dtostrf()` (voir [FieldMap](/docs/software/arduino/reference/exemples/lis2mdl#fieldmap)), puis assemble la ligne avec `snprintf()`. `logLine()` l'écrit sur la console et l'ajoute à la fin du fichier avec `writeLine()`. Si le nombre d'octets écrits ne vaut pas la longueur de la ligne plus un (le retour à la ligne), il écrit `Écriture impossible (flash pleine ?).`. Le programme attend ensuite une seconde. Comme chaque écriture attend que le DAPLink ait fini, l'intervalle entre deux lignes est un peu plus long qu'une seconde, et la première colonne, le nombre entier de secondes écoulées, peut sauter une valeur de temps en temps. Quand ce nombre atteint 60, le programme arrête l'enregistrement : `loop()` ne fait plus rien jusqu'au prochain démarrage.

Les valeurs ne sont pas calibrées, comme dans [BasicReader](/docs/software/arduino/reference/exemples/lis2mdl#basicreader).

Le fichier se lit comme celui de [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger) : le lecteur **STEAMI** le montre tel qu'il était au démarrage du DAPLink. Pour voir les nouvelles lignes, débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher ; le bouton Reset ne suffit pas. Le rebranchement redémarre aussi l'exemple, qui ajoute une nouvelle série. Le fichier s'ouvre ensuite avec un tableur, où chaque série commence par sa ligne de titres et repart de 0 seconde.

La constante `ERASE_FLASH_ON_START` vaut `false`. En la passant à `true`, le programme efface tout le fichier avec `clearFlash()` à chaque démarrage, avant de le nommer, et écrit `Flash effacée.`, ou `Effacement de la flash impossible.` avant de s'arrêter si l'effacement échoue : l'effacement prend jusqu'à une vingtaine de secondes selon la taille du fichier, et les mesures précédentes sont perdues. La page [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb) donne les règles de ce fichier.

**Voir aussi** : [Boussole](/docs/software/arduino/explorer/mouvement/boussole).
