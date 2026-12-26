---
title: Un journal de mesures
sidebar_position: 1
description: 'Écrire 200 lignes de mesures simulées, les relire et en calculer les statistiques.'
---

<!-- cspell:ignore activites projets humidite -->

# Un journal de mesures

![Un personnage déroule une longue liste de mesures ; un autre en montre le graphique](/img/software/explorer/fichiers-journal-banniere.webp)

Ce programme montre tout le parcours d'un relevé : écrire des mesures dans le [fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb), les relire, puis en calculer le minimum, la moyenne et le maximum. Les mesures sont simulées : aucun capteur n'est lu.

**Matériel** : la carte seule.

:::warning Cet exemple efface le fichier à chaque lancement

Il renomme le fichier du lecteur **STEAMI** en **SENSORS.CSV** et **efface tout son contenu**, par exemple un relevé de [`data_logger.py`](/docs/software/micropython/reference/exemples/daplink-flash#data_logger), avant d'y écrire ses 200 lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

```python file=.external/micropython-steami-sample/examples/daplink-flash/sensor-log/main.py confirm="Renomme SENSORS.CSV le fichier du disque USB, efface tout son contenu dans la mémoire flash externe, puis y écrit 201 lignes de valeurs simulées : le contenu précédent est perdu"

```

**Dossier** : <LienSample id="daplink-flash/sensor-log" />.

## Essayer

[![La carte vide le fichier SENSORS.CSV, y écrit 200 lignes, les relit, puis donne le minimum, la moyenne et le maximum de chaque colonne](/img/diagrams/fichiers-journal.svg)](pathname:///img/diagrams/fichiers-journal.svg)

1. Copier d'abord le fichier du lecteur **STEAMI** sur l'ordinateur s'il compte. Lancer le programme et confirmer : la console écrit `WHO_AM_I du DAPLink Flash : 0x4C`, puis `Écriture de 200 lignes dans SENSORS.CSV ...`
2. Attendre une minute environ, sans débrancher la carte : elle vide le fichier, puis y écrit l'en-tête et les 200 lignes. La console écrit ensuite `Écriture terminée.` et `Relecture...`
3. Quelques secondes plus tard, lire `200 lignes de données lues.`, le tableau, puis `Taille du fichier : 4094 octets` :

   ```text
   === Statistiques (200 lignes) ===
                  Min      Moy      Max
   Temp (°C) :    20.0     25.0     30.0
   Hum (%) :      30.0     49.0     70.0
   Pres (hPa) :  990.0   1014.3   1039.7
   ```

4. Relancer le programme : les résultats sont les mêmes, car les mesures simulées sont toujours tirées dans le même ordre.
5. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : **SENSORS.CSV** apparaît sur le lecteur **STEAMI**. L'ouvrir avec un tableur.

## Comment ça marche

Le fichier contient l'en-tête `id;temperature;humidite;pression`, puis une ligne par mesure : son numéro (de 0 à 199) et les trois valeurs, séparés par des points-virgules. Un générateur pseudo-aléatoire tire ces valeurs entre 20 et 30 °C pour la température, 30 et 70 % pour l'humidité, 990 et 1040 hPa pour la pression. Chaque ajout attend que le DAPLink ait fini le précédent, et le DAPLink cherche la fin du fichier avant chaque ajout.

Le programme n'intercepte aucune erreur : un DAPLink absent l'arrête sur une `OSError` avant toute modification, une écriture refusée sur une `OSError`. Avec un firmware DAPLink trop ancien pour relire le fichier (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/daplink-flash#le-driver-en-bref)), les lignes sont écrites, mais le programme s'arrête après `Relecture...` sur `OSError: DAPLink firmware too old or bridge not answering`.

Le pont s'obtient avec `DaplinkBridge(Steami.i2c())`, le bus interne de la couche `steami`. Le nom vient des constantes `NOM_FICHIER` et `EXTENSION`, le nombre de lignes de `NB_LIGNES`. Après `set_filename()` et `clear_flash()`, comme [`write_csv.py`](/docs/software/micropython/reference/exemples/daplink-flash#write_csv), le programme écrit l'en-tête avec `write_line()`.

Pour chaque ligne, le programme tire trois nombres pseudo-aléatoires avec un générateur congruentiel linéaire : `graine = (graine × 1103515245 + 12345)`, gardé sur 31 bits par `& 0x7FFFFFFF`, en partant de 12345. Le reste de la division par 1000, 4000 ou 5000, divisé par 100, s'ajoute à 20, 30 ou 990. `format()` assemble la ligne avec une décimale par valeur (`{:.1f}`), et `write()` l'envoie avec son retour à la ligne, en une seule commande : chaque ligne fait moins de 30 octets.

`read()` relit ensuite tout le fichier, 4094 octets en 16 secteurs. Le programme le découpe aux retours à la ligne, saute l'en-tête et les lignes vides, puis découpe chaque ligne aux points-virgules. Il ignore une ligne qui n'a pas exactement quatre champs et convertit les trois valeurs avec `float()`. Il garde pour chaque colonne la plus petite valeur, la plus grande et la somme, d'où la moyenne, écrite sur 7 caractères avec une décimale (`{:7.1f}`).

**En Arduino** : le croquis Arduino de la page [Un journal de mesures](/docs/software/arduino/explorer/fichiers/disque-usb/journal) écrit les mêmes messages et les mêmes lignes.

**Voir aussi** : [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb).
