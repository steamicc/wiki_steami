---
title: Un journal de mesures
sidebar_position: 1
description: 'Écrire 200 lignes de mesures simulées, les relire et en calculer les statistiques.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets humidite -->

# Un journal de mesures

![Un personnage déroule une longue liste de mesures ; un autre en montre le graphique](/img/software/explorer/fichiers-journal-banniere.webp)

Ce croquis montre tout le parcours d'un relevé : écrire des mesures dans le [fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb), les relire, puis en calculer le minimum, la moyenne et le maximum. Les mesures sont simulées : aucun capteur n'est lu.

**Matériel** : la carte seule.

:::warning Cet exemple efface le fichier à chaque démarrage

À chaque démarrage (téléversement, bouton Reset, rebranchement), il renomme le fichier du lecteur **STEAMI** en **SENSORS.CSV** et **efface tout son contenu**, par exemple un relevé de [data_logger](/docs/software/arduino/reference/exemples/daplink-flash#data_logger), avant d'y écrire ses 200 lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

```cpp file=.external/arduino-steami-sample/examples/daplink-flash/sensor-log/sensor-log.ino

```

<EssayerExemple
  id="daplink-flash/sensor-log"
  source="sample"
  confirmation="Renomme le fichier du disque USB de la carte en SENSORS.CSV, efface tout son contenu dans la mémoire flash externe puis y écrit 201 lignes de valeurs simulées, à chaque démarrage du programme. L'ancien contenu est perdu."
/>

## Essayer

[![La carte vide le fichier SENSORS.CSV, y écrit 200 lignes, les relit, puis donne le minimum, la moyenne et le maximum de chaque colonne](/img/diagrams/fichiers-journal.svg)](pathname:///img/diagrams/fichiers-journal.svg)

1. Copier d'abord le fichier du lecteur **STEAMI** sur l'ordinateur s'il compte. Téléverser le croquis : le moniteur série écrit `WHO_AM_I du DAPLink Flash : 0x4C`, puis `Écriture de 200 lignes dans SENSORS.CSV ...`
2. Attendre une minute environ, sans débrancher la carte : elle vide le fichier, puis y écrit l'en-tête et les 200 lignes. Le moniteur série écrit ensuite `Écriture terminée.` et `Relecture...`
3. Quelques secondes plus tard, lire `200 lignes de données lues.`, le tableau, puis `Taille du fichier : 4094 octets` :

   ```text
   === Statistiques (200 lignes) ===
                  Min      Moy      Max
   Temp (°C) :    20.0     25.0     30.0
   Hum (%) :      30.0     49.0     70.0
   Pres (hPa) :  990.0   1014.3   1039.7
   ```

4. Appuyer sur le bouton **Reset** : le croquis efface le fichier et recommence. Les résultats sont les mêmes, car les mesures simulées sont toujours tirées dans le même ordre.
5. Pour ouvrir le fichier sur l'ordinateur, téléverser d'abord un croquis qui n'y écrit pas, par exemple celui de [Lire la configuration](../configuration.md#lire-la-configuration) : sinon, le rebranchement relance celui-ci, qui efface le fichier et le réécrit. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : **SENSORS.CSV** apparaît sur le lecteur **STEAMI**.

## Comment ça marche

Le fichier contient l'en-tête `id;temperature;humidite;pression`, puis une ligne par mesure : son numéro (de 0 à 199) et les trois valeurs, séparés par des points-virgules. Un générateur pseudo-aléatoire tire ces valeurs entre 20 et 30 °C pour la température, 30 et 70 % pour l'humidité, 990 et 1040 hPa pour la pression. Chaque ajout prend environ 0,2 seconde, car le DAPLink cherche la fin du fichier, puis écrit la ligne.

Les messages `Pont DAPLink introuvable.`, `Nom de fichier refusé.`, `Échec de l'effacement : le fichier n'est pas vide.` et `Échec de l'écriture (flash pleine ?).` signalent l'étape qui a échoué, et le programme s'arrête alors. `Aucune ligne de données pour calculer les statistiques.` signifie qu'aucune ligne de mesure n'a pu être relue.

Tout se passe dans `setup()`, et `loop()` est vide. Le nom vient des constantes `NOM_FICHIER` et `EXTENSION`, le nombre de lignes de `NB_LIGNES`. Après `setFilename()` et `clearFlash()`, comme [write_csv](/docs/software/arduino/reference/exemples/daplink-flash#write_csv), le programme écrit l'en-tête avec `writeLine()`.

Pour chaque ligne, la fonction `graineSuivante()` de l'exemple donne trois nombres pseudo-aléatoires : un générateur congruentiel linéaire, `graine = (graine × 1103515245 + 12345)` gardé sur 31 bits, qui part de 12345. Le reste de la division par 1000, 4000 ou 5000, divisé par 100, s'ajoute à 20, 30 ou 990. Avec la bibliothèque C par défaut (Newlib Nano), `snprintf()` n'écrit pas les nombres à virgule : `dtostrf()` les met en texte avec une décimale, puis `snprintf()` assemble la ligne, retour à la ligne compris. Le programme l'envoie avec `write()`, en une seule commande, alors que `writeLine()` en aurait envoyé deux.

`read(contenu, sizeof(contenu) - 1)` relit ensuite tout le fichier dans le tableau `contenu` de 5120 octets, qui garde une place pour le caractère nul de fin : 4094 octets, en 16 secteurs. Le programme découpe ce texte aux retours à la ligne, saute l'en-tête, et la fonction `lireLigne()` découpe chaque ligne aux points-virgules. Elle refuse une ligne qui n'a pas exactement quatre champs et convertit les trois valeurs avec `strtof()`. Le programme garde pour chaque colonne la plus petite valeur, la plus grande et la somme, d'où la moyenne. La fonction `ecrireStatistique()` écrit chaque ligne du tableau avec `dtostrf()`, sur 7 caractères et une décimale.

Le programme MicroPython de la page [Un journal de mesures](/docs/software/micropython/explorer/fichiers/disque-usb/journal) écrit les mêmes messages.

**Voir aussi** : [Fichier du disque USB](/docs/software/arduino/explorer/fichiers/disque-usb).
