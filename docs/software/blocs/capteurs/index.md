---
title: Capteurs
sidebar_position: 5
description: Les blocs des capteurs de la carte STeaMi, rangés par fonction.
---

# Capteurs en blocs

Les blocs des capteurs de la carte sont dans **Capteurs › STeaMi**. Chacun donne une mesure, à brancher dans un autre bloc : **[Écran] afficher la valeur**, **écrire dans la console**, une condition **si**, un calcul.

## Avant de commencer

Une mesure est lue au moment où le bloc s'exécute. Pour suivre une mesure qui change, placer les blocs dans **Répéter indéfiniment**, avec un bloc **attendre** pour régler le rythme.

## Quel composant répond selon la release

Les blocs portent le nom du composant de la carte pour laquelle l'éditeur est ouvert, par exemple **[BME280] humidité** pour une V1c et **[WSEN_HIDS] humidité** pour une V1a ou une V1b (voir [Quel composant pour quelle fonction](../carte.md#quel-composant-pour-quelle-fonction)). Le programme, lui, lit le bon capteur sur les trois révisions. Le tableau des composants de chaque révision est dans [Capteurs en MicroPython](../../micropython/capteurs/index.md#quel-composant-répond-selon-la-release).

### Reconnaître la carte

Le capteur de lumière, de couleur et de gestes n'existe que sur les V1a et V1b : ses blocs n'apparaissent que dans l'éditeur ouvert pour ces révisions. Lancés sur une V1c, ils renvoient 0 : voir [Reconnaître la carte](../carte.md).

## Les pages par fonction

| Page                                                  | Blocs                                                                    |
| ----------------------------------------------------- | ------------------------------------------------------------------------ |
| [Mouvement](./mouvement.md)                           | accélération, vitesse angulaire, orientation, carte secouée, chute libre |
| [Boussole](./boussole.md)                             | cap, direction, champ magnétique, étalonnage                             |
| [Distance](./distance.md)                             | distance, objet proche                                                   |
| [Température, humidité, pression](./environnement.md) | température, humidité, pression et altitude, point de rosée              |
| [Lumière, couleur et gestes](./lumiere.md)            | lumière ambiante, couleur, geste (V1a et V1b)                            |
| [Batterie](./batterie.md)                             | charge, tension, courant, capacité, santé, temps restant, en charge      |
| [Microphone](./microphone.md)                         | niveau sonore, son fort, fréquence, durée de mesure, échantillons        |

## Calibration

Les calibrations enregistrées dans la carte (température, accéléromètre, boussole) sont appliquées sans rien faire. La boussole a ses propres blocs d'étalonnage : voir [Boussole](./boussole.md#calibration). L'activité [Calibrer les capteurs](../activites/calibration.md) explique la démarche capteur par capteur, pour la classe.

## Aller plus loin : les pilotes

Chaque composant a aussi son pilote dans la bibliothèque MicroPython, inclus dans le firmware, sauf ceux des composants propres aux V1a et V1b, qui s'installent à part. Il donne accès à tout ce que le composant sait faire : modes de mesure, filtres, réglages. Les pilotes n'ont pas de bloc : voir [Aller plus loin : les pilotes](../../micropython/capteurs/index.md#aller-plus-loin--les-pilotes), et la section « Avec le pilote » en bas de chaque page.

## Les capteurs Grove

Les autres sous-catégories de **Capteurs** (Gaz, Météo, Son et lumière, Distance et mouvement) lisent des modules à brancher sur la carte, par exemple un capteur de CO2 SCD30 ou un capteur d'humidité du sol. Ces blocs ne sont pas décrits dans ce wiki.

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/index.md) et [en Arduino](../../arduino/capteurs/index.md).
