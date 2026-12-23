---
title: Calibrer une série de cartes
sidebar_position: 3
description: Calibrer les cartes STeaMi d'une classe avant une séance. Quels capteurs calibrer selon l'activité, avec quelle référence, comment passer d'une carte à l'autre et vérifier le résultat.
---

# Calibrer une série de cartes

Une carte neuve n'a aucune calibration enregistrée, et la plupart des activités s'en passent. Calibrer sert quand la classe compare ses mesures, entre cartes ou avec un instrument. La calibration est enregistrée **dans la carte** : elle s'applique ensuite en MicroPython, en blocs et en Arduino, sans rien changer aux programmes.

Pour faire découvrir la calibration aux élèves, voir plutôt l'activité [Calibrer les capteurs](../micropython/parcours/calibrer/index.md).

## Choisir les capteurs à calibrer

Ne calibrer que ce qui sert à l'activité prévue :

| Capteur       | À calibrer pour…                                    | Référence                       | Temps de mesure, par carte              |
| ------------- | --------------------------------------------------- | ------------------------------- | --------------------------------------- |
| Accéléromètre | un niveau à bulle, une mesure d'inclinaison         | une table bien horizontale      | quelques secondes                       |
| Boussole      | suivre un cap, s'orienter                           | aucune : la carte tourne        | 12 secondes                             |
| Température   | comparer les cartes entre elles ou à un thermomètre | un thermomètre                  | une dizaine de minutes de stabilisation |
| Microphone    | comparer des niveaux sonores                        | un sonomètre et un son constant | une dizaine de secondes                 |

[![Quatre dessins. Accéléromètre : la carte à plat sur une table horizontale, sans la toucher. Boussole : la carte tournée dans tous les sens, loin du métal et des aimants. Température : la carte à côté d'un thermomètre, une dizaine de minutes. Microphone : la carte à côté d'un sonomètre, devant un haut-parleur qui joue un son constant.](/img/diagrams/calibrer-serie.svg)](pathname:///img/diagrams/calibrer-serie.svg)

## Avant de commencer

1. [Préparer les cartes](./preparer-cartes/index.md) : l'interface USB doit être à jour, car les calibrations sont enregistrées dans sa zone de configuration. Préparer les cartes ensuite n'efface pas les calibrations.
2. Coller un numéro sur chaque carte et préparer un tableau de suivi :

   | Carte | Accéléromètre | Boussole | Température | Microphone | Vérifiée |
   | ----- | ------------- | -------- | ----------- | ---------- | -------- |
   | 1     |               |          |             |            |          |
   | 2     |               |          |             |            |          |

3. Utiliser **Chrome** ou **Edge**.

## Passer d'une carte à l'autre

Traiter **un capteur à la fois sur toutes les cartes** : le programme reste ouvert, et seule la carte change.

1. Dans la page du programme, cliquer sur **Ouvrir dans STeaMi Python**, puis choisir **Carte** en haut de l'éditeur.
2. Brancher la première carte et cliquer sur **Essayer**.
3. Suivre les consignes de la console ou de l'écran, et attendre le message de fin.
4. Débrancher la carte, cocher sa case, brancher la suivante et recommencer à l'étape 2.

**Essayer** lance le programme sans l'enregistrer : la carte garde le sien.

## Accéléromètre

Programme : [calibrate_accelerometer.py](../micropython/reference/exemples/steami-config/calibrations.md#calibrate_accelerometer).

1. Poser la carte à plat, écran vers le haut, sur une table horizontale. Vérifier la table avec un niveau : une pente de la table serait enregistrée comme un défaut du capteur.
2. Lancer le programme et ne plus toucher la carte jusqu'au message `Done!`.

Une carte nettement penchée est refusée : `The board is not lying flat, screen up: nothing saved.`

## Boussole

Programme : [compass_calibration.py](../micropython/reference/exemples/steami-board/mouvement/calibration-boussole.md).

1. S'éloigner des objets en métal, des aimants et des haut-parleurs. Prendre un câble USB assez long pour tourner la carte à la main.
2. Lancer le programme et appuyer sur **A**.
3. Tourner lentement la carte dans tous les sens pendant 12 secondes.
4. Lire `Calibration saved` dans la console. Le message `Calibration not saved` demande de recommencer en tournant davantage la carte.

## Température

Programme : [Enregistrer la correction de la température](../micropython/parcours/calibrer/temperature.md#temperature-enseignant).

1. Poser la carte et le thermomètre côte à côte, loin d'une main, d'une lampe ou d'un ordinateur.
2. Lancer le programme et attendre une dizaine de minutes, le temps que la mesure ne bouge plus. Appuyer alors sur **MENU**.
3. Régler la valeur du thermomètre avec **A** et **B**, puis valider avec **MENU**.
4. Vérifier le décalage affiché, puis l'enregistrer avec **A**.

La carte chauffe, et la correction contient cet échauffement : elle vaut pour une utilisation semblable, écran allumé et même alimentation.

## Microphone

Programme : [calibrate_microphone.py](../micropython/reference/exemples/steami-config/calibrations.md#calibrate_microphone).

1. Jouer un bruit constant autour de 1 kHz sur un haut-parleur, nettement plus fort que la salle, et tenir le sonomètre à côté de la carte. Une voix ou un son pur ne conviennent pas (voir [calibrate_microphone.py](../micropython/reference/exemples/steami-config/calibrations.md#calibrate_microphone)).
2. Écrire le niveau lu sur le sonomètre dans le programme, à la ligne `REFERENCE_DB_SPL`.
3. Lancer le programme sans changer le son.

Garder le haut-parleur, le sonomètre et les cartes à la même place pour toute la série : relire quand même le sonomètre à chaque carte.

## Vérifier

Lancer [show_config.py](../micropython/reference/exemples/steami-config/lecture.md#show_config) sur chaque carte. Il ne modifie rien et affiche ce qu'elle a enregistré :

- `(none)` sous le nom d'un capteur : sa calibration manque ;
- la calibration du microphone n'apparaît que sous `Raw data`, avec la clé `mi`.

Comparer ensuite deux ou trois cartes posées côte à côte : leurs mesures doivent se rapprocher.

## Quand recommencer

Une calibration reste dans la carte quand on change de programme, quand on réinstalle MicroPython et quand on éteint la carte. La refaire :

- quand les conditions changent, par exemple un boîtier pour la température ou un aimant à demeure pour la boussole ;
- après [erase_config.py](../micropython/reference/exemples/steami-config/remplacer-effacer.md#erase_config) ou `populate_demo_config.py`, qui effacent ou remplacent les réglages de la carte.

## Voir aussi

- [Calibrations des capteurs](../micropython/explorer/fichiers/calibrations.md) : ce que la carte enregistre et comment elle l'applique
- [Calibrer les capteurs](../micropython/parcours/calibrer/index.md) : l'activité pour les élèves
