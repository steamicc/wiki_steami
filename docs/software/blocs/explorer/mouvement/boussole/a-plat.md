---
title: Le cap, carte à plat
sidebar_position: 1
description: "La direction du nord, la carte posée ou tenue à l'horizontale."
---

<!-- cspell:ignore activites projets -->

# Le cap, carte à plat

![Une grande boussole posée à plat ; un personnage part dans la direction de l'aiguille rouge](/img/software/explorer/boussole-a-plat-banniere.webp)

Le cap n'est juste qu'avec la carte tenue à plat. Ce programme dessine une rose des vents qui suit le cap, et écrit la direction dans la console :

<Blocs sample="boussole/cap" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher la boussole au cap, écrire la direction dans la console, attendre 200 millisecondes" />

## Essayer

[![La carte à plat vue de dessus, dans quatre positions : cap 0° N quand le bord de la prise USB pointe vers le nord, 90° E vers l'est, 180° S vers le sud, 270° W vers l'ouest](/img/diagrams/boussole-a-plat.svg)](pathname:///img/diagrams/boussole-a-plat.svg)

1. Calibrer d'abord la boussole, sauf si une calibration est déjà enregistrée dans la carte : placer le bloc <Selon vittascience="[LIS2MDL] calibrer (boussole) pendant 12 s et ne pas enregistrer" makecode="étalonner la boussole pendant 12 s" /> au début du programme, puis tourner la carte [dans tous les sens](#calibration) après le lancement.
2. Poser la carte à plat, écran vers le haut, et la tourner jusqu'à lire `N` dans la console : le haut de l'écran pointe vers le nord, et le `N` de la rose est en haut.
3. La tourner d'un quart de tour dans le sens des aiguilles d'une montre : la console écrit `E`, et le `N` de la rose passe à gauche, comme sur la photo.
4. Continuer jusqu'au tour complet : la carte tourne, mais le `N` et l'aiguille montrent toujours le nord.

![Écran rond de 240 pixels d'une V1c : une rose des vents avec N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/blocs/boussole-cap-v1c.webp)

## Calibration

Un aimant, un câble ou une pièce métallique proche fausse le cap. L'étalonnage corrige l'effet de ce qui est fixé à la carte. Le bloc <Selon vittascience="[LIS2MDL] calibrer (boussole) pendant 12 s et ne pas enregistrer" makecode="étalonner la boussole pendant 12 s" /> le lance : pendant les 12 secondes, tourner la carte lentement dans toutes les directions, par exemple avec ces trois tours. La correction reste valable jusqu'au prochain redémarrage.

[![Trois tours lents pendant les 12 secondes de la calibration : un tour à plat, un tour tête en bas, un tour sur le côté](/img/diagrams/boussole-calibration.svg)](pathname:///img/diagrams/boussole-calibration.svg)

## Enregistrer la calibration

<Vittascience>

Avec le choix **enregistrer dans la carte**, la correction est écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage. La variante du bloc qui finit par **: réussi** renvoie vrai si l'étalonnage a réussi.

</Vittascience>

<MakeCode>

Le **+** du bloc ajoute **et enregistrer** : avec **oui**, la correction est écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage. Placé après, le bloc **l'étalonnage a réussi** vaut vrai si la carte a assez tourné.

</MakeCode>

## Nord géographique

Le cap est compté depuis le nord magnétique. Le nord géographique s'en écarte de la déclinaison magnétique du lieu, quelques degrés au plus en France métropolitaine. Aucun bloc ne la règle : pour viser le nord géographique, ajouter la déclinaison au cap avec un bloc de calcul, ou voir [Nord géographique](/docs/software/micropython/explorer/mouvement/boussole/a-plat#nord-géographique) en MicroPython.
