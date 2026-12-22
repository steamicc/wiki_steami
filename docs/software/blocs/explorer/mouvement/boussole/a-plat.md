---
title: Le cap, carte à plat
sidebar_position: 1
description: "La direction du nord, la carte posée ou tenue à l'horizontale."
---

<!-- cspell:ignore activites projets -->

# Le cap, carte à plat

Le cap n'est juste qu'avec la carte tenue à plat. Ce programme dessine une rose des vents qui suit le cap, et écrit la direction dans la console :

<Blocs sample="boussole/cap" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher la boussole au cap, actualiser l'écran, écrire la direction dans la console, attendre 200 millisecondes" />

![Écran rond de 240 pixels d'une V1c : une rose des vents avec N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/blocs/boussole-cap-v1c.webp)

La rose tourne pour que `N` et l'aiguille montrent le nord. Sur la photo, le haut de l'écran pointe vers l'est, et la console écrit `E`.

## Calibration

Un aimant, un câble ou une pièce métallique proche fausse le cap. L'étalonnage corrige l'effet de ce qui est fixé à la carte. Le bloc **[LIS2MDL] calibrer (boussole) pendant 12 s et ne pas enregistrer** le lance : pendant les 12 secondes, tourner la carte lentement dans toutes les directions. La correction reste valable jusqu'au prochain redémarrage.

## Enregistrer la calibration

Avec le choix **enregistrer dans la carte**, la correction est écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage. La variante du bloc qui finit par **: réussi** renvoie vrai si l'étalonnage a réussi.

## Nord géographique

Le cap est compté depuis le nord magnétique. Le nord géographique s'en écarte de la déclinaison magnétique du lieu, quelques degrés au plus en France métropolitaine. Aucun bloc ne la règle : pour viser le nord géographique, ajouter la déclinaison au cap avec un bloc de calcul, ou voir [Nord géographique](/docs/software/micropython/explorer/mouvement/boussole/a-plat#nord-géographique) en MicroPython.
