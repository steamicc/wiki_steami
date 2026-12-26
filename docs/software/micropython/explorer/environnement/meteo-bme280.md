---
title: Suivre le temps qu'il fait (V1c)
sidebar_position: 3
description: "Les mesures du BME280 et l'altitude, enregistrées toutes les 5 secondes."
---

<!-- cspell:ignore activites projets humidite -->

# Suivre le temps qu'il fait (V1c)

![Un nuage passe devant le soleil derrière la fenêtre ; un personnage trace une courbe qui descend](/img/software/explorer/environnement-meteo-banniere.webp)

Ce programme demande le capteur BME280, présent sur la V1c seulement. Il enregistre la température, la pression, l'humidité et l'altitude toutes les 5 secondes.

:::warning

Ce programme **modifie la carte** : il nomme `WEATHER.CSV` le [fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb) et y ajoute ses lignes à la suite de celles qui existent. Il ne l'efface jamais : un nouveau lancement continue le même fichier. Pour repartir d'un fichier vide, voir les explications qui suivent le programme.

:::

```python file=.external/micropython-steami-sample/examples/bme280/weather-station/main.py confirm="Nomme WEATHER.CSV le fichier du disque USB, puis y ajoute une ligne toutes les 5 secondes dans la mémoire flash externe, jusqu'à l'arrêt du programme ; les lignes déjà écrites restent"

```

**Dossier** : <LienSample id="bme280/weather-station" />.

## Essayer

[![En bas d'un escalier, 991,9 hPa et une altitude de 180 m. Environ 3 m plus haut, 991,5 hPa et 183 m. Les valeurs changent peu à peu](/img/diagrams/environnement-meteo-bme280.svg)](pathname:///img/diagrams/environnement-meteo-bme280.svg)

1. Lancer le programme : toutes les 5 secondes, la console écrit une ligne de la forme `T : 23.0 C  P : 991.9 hPa  H : 34.9 %RH  Alt : 180 m` : la température, la pression, l'humidité et l'altitude estimée.
2. Monter un étage avec la carte : la pression baisse d'environ 0,4 hPa et l'altitude augmente d'environ 3 m, peu à peu, à cause du filtre.
3. Souffler de près sur la carte : l'humidité monte.
4. Débrancher le câble USB, et aussi la batterie si elle est branchée, puis rebrancher : le fichier `WEATHER.CSV` du lecteur **STEAMI** est à jour (voir [Fichier du disque USB](/docs/software/micropython/explorer/fichiers/disque-usb)). Il contient les mêmes valeurs, sous la forme `23.0;991.9;34.9;180`, après la ligne de titres `temperature;pression;humidite;altitude`.

## Comment ça marche

Ce programme enregistre un relevé dans le fichier du disque USB, avec le pilote `daplink_flash`. Le croquis Arduino de la page [Suivre le temps qu'il fait (V1c)](/docs/software/arduino/explorer/environnement/meteo-bme280) est différent : il suit la tendance de la pression toutes les 10 secondes, sans rien écrire sur la carte.

Le capteur est réglé pour des mesures de pression peu bruitées : `set_oversampling()` prend deux échantillons pour la température et l'humidité, seize pour la pression, ce qui porte une mesure à 49 ms au plus, et `set_iir_filter(FILTER_16)` active le filtre le plus fort. `set_continuous(standby=STANDBY_1000_MS)` fait mesurer le capteur en continu, avec une pause d'une seconde : environ une mesure par seconde. Dans la boucle, `read()` ne déclenche rien : il lit la dernière mesure terminée, et le programme n'en garde qu'une sur cinq environ. D'après la fiche technique de Bosch, avec ce filtre, il faut une vingtaine de mesures, ici une vingtaine de secondes, pour que la valeur lue suive les trois quarts d'un changement de pression ou de température.

Le programme crée le pilote du capteur, le pont DAPLink (`DaplinkBridge`) et le fichier (`DaplinkFlash`) sur le bus I²C interne, `Steami.i2c()`. `set_filename("WEATHER", "CSV")` renomme le fichier du disque USB, sans effacer son contenu. `read_sector(0)` lit ensuite le premier secteur du fichier, en octets bruts : un fichier vide commence par l'octet `0xFF`, et si la lecture échoue (`OSError`), le programme prend le fichier pour vide. Seulement alors, `write_line()` écrit la ligne de titres. Chaque `write_line()` de la boucle ajoute une ligne à la fin du fichier. Le programme ne s'arrête pas de lui-même : après **Arrêter**, les lignes déjà écrites restent dans le fichier, et un nouveau lancement ajoute les siennes à la suite, sans nouvel en-tête. Pour repartir d'un fichier vide, appeler une fois `fichier.clear_flash()` dans une copie du programme, puis `fichier.read_sector(0)`, qui attend la fin de l'effacement.

À part cette lecture du premier secteur, le programme n'intercepte aucune erreur. Une fois lancé, il s'arrête sur une `OSError` dans trois cas : une lecture du capteur qui échoue, une écriture dans le fichier que le DAPLink refuse, ou un DAPLink qui reste occupé plus de 30 secondes.

`capteur.altitude(pressure_hpa=pression)` convertit la pression déjà lue, sans nouvelle mesure, avec la formule de [`altitude.py`](/docs/software/micropython/reference/exemples/bme280#altitude) et la pression au niveau de la mer de l'attribut `sea_level_pressure_hpa`, 1013,25 hPa. La ligne en commentaire `capteur.sea_level_pressure_hpa = 1020.0` montre comment donner la pression du jour, pour une altitude plus juste.
