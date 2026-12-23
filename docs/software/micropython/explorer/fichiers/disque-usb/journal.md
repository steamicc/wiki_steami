---
title: Un journal de mesures
sidebar_position: 1
description: 'Écrire 200 lignes de mesures simulées, les relire et en calculer les statistiques.'
---

<!-- cspell:ignore activites projets humidite -->

# Un journal de mesures

Ce programme montre tout le parcours d'un relevé : écrire des mesures dans le [fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb), les relire, puis en calculer le minimum, la moyenne et le maximum. Les mesures sont simulées : aucun capteur n'est lu.

**Matériel** : la carte seule.

:::warning Cet exemple efface le fichier à chaque lancement

Il renomme le fichier du lecteur **STEAMI** en **SENSORS.CSV** et **efface tout son contenu**, par exemple un relevé de [`data_logger.py`](/docs/software/micropython/reference/exemples/daplink-flash#data_logger), avant d'y écrire ses 200 lignes. Copier d'abord le fichier sur l'ordinateur s'il compte.

:::

**Ce qu'on observe** : d'après le code de l'exemple, la console écrit d'abord :

```text
WHO_AM_I du DAPLink Flash : 0x4C
Écriture de 200 lignes dans SENSORS.CSV ...
```

puis plus rien pendant de longues secondes : le programme efface le fichier, puis y écrit une ligne d'en-tête et 200 lignes de mesures simulées. Chaque ajout attend que le DAPLink ait fini le précédent, et le DAPLink cherche la fin du fichier avant chaque ajout : l'écriture prend de l'ordre d'une minute. Viennent ensuite `Écriture terminée.` et `Relecture...`, puis, après quelques secondes de lecture, `200 lignes de données lues.` et le tableau des statistiques :

```text
=== Statistiques (200 lignes) ===
               Min      Moy      Max
Temp (°C) :    20.0     25.0     29.9
Hum (%) :      30.0     49.0     70.0
Pres (hPa) :  990.0   1014.3   1039.7
```

Chaque ligne donne, pour la température, l'humidité et la pression, la plus petite valeur, la moyenne et la plus grande, avec une décimale. La dernière ligne de la console donne la taille du fichier, `Taille du fichier : 4094 octets` d'après le code. Le programme s'arrête ensuite.

Les valeurs ne viennent d'aucun capteur : un générateur pseudo-aléatoire les tire entre 20 et 30 °C pour la température, 30 et 70 % pour l'humidité, 990 et 1040 hPa pour la pression. Comme il part toujours de la même valeur, chaque lancement écrit les mêmes lignes et affiche les mêmes statistiques. Après un débranchement puis un rebranchement de la carte, le fichier **SENSORS.CSV** apparaît sur le lecteur **STEAMI** : l'en-tête `id;temperature;humidite;pression`, puis une ligne par mesure, avec son numéro (de 0 à 199) et les trois valeurs, séparés par des points-virgules.

Le programme n'intercepte aucune erreur : un DAPLink absent l'arrête sur une `OSError` avant toute modification, une écriture refusée sur une `OSError`. Avec un firmware DAPLink trop ancien pour relire le fichier (voir [Le pilote en bref](/docs/software/micropython/reference/exemples/daplink-flash#le-driver-en-bref)), la console écrit `0 lignes de données lues.`, le titre et l'en-tête du tableau, puis le programme s'arrête sur une `ZeroDivisionError` : il calcule une moyenne sur 0 ligne.

```python file=.external/micropython-steami-sample/examples/daplink-flash/sensor-log/main.py confirm="Renomme SENSORS.CSV le fichier du disque USB, efface tout son contenu dans la mémoire flash externe, puis y écrit 201 lignes de valeurs simulées : le contenu précédent est perdu"

```

**Dossier** : <LienSample id="daplink-flash/sensor-log" />.

**Comment ça marche** : le pont s'obtient avec `DaplinkBridge(Steami.i2c())`, le bus interne de la couche `steami`. Le nom vient des constantes `NOM_FICHIER` et `EXTENSION`, le nombre de lignes de `NB_LIGNES`. Après `set_filename()` et `clear_flash()`, comme [`write_csv.py`](/docs/software/micropython/reference/exemples/daplink-flash#write_csv), le programme écrit l'en-tête avec `write_line()`.

Pour chaque ligne, le programme tire trois nombres pseudo-aléatoires avec un générateur congruentiel linéaire : `graine = (graine × 1103515245 + 12345)`, gardé sur 31 bits par `& 0x7FFFFFFF`, en partant de 12345. Le reste de la division par 1000, 4000 ou 5000, divisé par 100, s'ajoute à 20, 30 ou 990. `format()` assemble la ligne avec une décimale par valeur (`{:.1f}`), et `write()` l'envoie avec son retour à la ligne, en une seule commande : chaque ligne fait moins de 30 octets.

`read()` relit ensuite tout le fichier, 4094 octets en 16 secteurs. Le programme le découpe aux retours à la ligne, saute l'en-tête et les lignes vides, puis découpe chaque ligne aux points-virgules. Il ignore une ligne qui n'a pas exactement quatre champs et convertit les trois valeurs avec `float()`. Il garde pour chaque colonne la plus petite valeur, la plus grande et la somme, d'où la moyenne, écrite sur 7 caractères avec une décimale (`{:7.1f}`).

**En Arduino** : le croquis Arduino de la page [Un journal de mesures](/docs/software/arduino/explorer/fichiers/disque-usb/journal) écrit les mêmes messages et les mêmes lignes.

**Voir aussi** : [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb).
