---
title: Boussole
sidebar_position: 2
description: Lire le cap et la direction de la boussole de la carte STeaMi, et l'étalonner, avec les blocs.
---

# Boussole : magnétomètre

| Bloc (Capteurs › STeaMi)                             | Ce qu'il donne                                               |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| **cap de la boussole (°)**                           | de 0 à 360°, 0° quand le haut de l'écran pointe vers le nord |
| **cap de la boussole compensé de l'inclinaison (°)** | le même cap, qui reste juste avec la carte penchée           |
| **direction de la boussole**                         | un texte : `N`, `NE`, `E`, `SE`, `S`, `SW`, `W` ou `NW`      |
| **champ magnétique x / y / z / intensité (µT)**      | le champ mesuré par le magnétomètre                          |
| **étalonner la boussole**                            | l'étalonnage décrit plus bas                                 |

## Carte tenue à plat

Le cap n'est juste qu'avec la carte tenue à plat. Ce programme dessine une rose des vents qui suit le cap, et écrit la direction dans la console :

<Blocs sample="boussole/cap" alt="Programme en blocs : répéter indéfiniment effacer l'écran, dessiner une boussole au cap de la boussole, actualiser l'écran, écrire la direction de la boussole dans la console, attendre 200 millisecondes" />

![Écran rond de 240 pixels d'une V1c : une rose des vents avec N à gauche, E en haut, S à droite et W en bas, l'aiguille vers N](/img/software/blocs/boussole-cap-v1c.png)

La rose tourne pour que `N` et l'aiguille montrent le nord. Sur la photo, le haut de l'écran pointe vers l'est, et la console écrit `E`.

### Calibration

Un aimant, un câble ou une pièce métallique proche fausse le cap. L'étalonnage corrige l'effet de ce qui est fixé à la carte. Le bloc **étalonner la boussole jusqu'au redémarrage** le lance : pendant 12 secondes, tourner la carte lentement dans toutes les directions. La correction reste valable jusqu'au prochain redémarrage.

### Enregistrer la calibration

Avec le choix **enregistrer sur la carte**, la correction est écrite dans la zone de configuration de la carte et appliquée à chaque démarrage, sans refaire l'étalonnage. Le bloc **étalonner la boussole pendant 12 s … et vérifier le résultat** renvoie vrai si l'étalonnage a réussi.

### Nord géographique

Le cap est compté depuis le nord magnétique. Le nord géographique s'en écarte de la déclinaison magnétique du lieu, quelques degrés au plus en France métropolitaine. Aucun bloc ne la règle : pour viser le nord géographique, ajouter la déclinaison au cap avec un bloc de calcul, ou voir [Nord géographique](../../micropython/capteurs/boussole.md#nord-géographique) en MicroPython.

## Carte tenue inclinée

Le bloc **cap de la boussole** suppose la carte tenue à plat. Penchée, elle donne un cap faux : en France, une inclinaison de 20° suffit à le fausser d'une trentaine de degrés.

Le bloc **cap de la boussole compensé de l'inclinaison (°)** corrige le cap avec l'accéléromètre. Il suit la même convention : 0° quand le haut de l'écran pointe vers le nord. Carte à plat, les deux caps sont égaux. Penchée jusqu'à 60° environ, la carte garde un cap compensé à peu près stable. Le préférer dès que la carte est tenue à la main pour lire l'écran, ou fixée de biais sur un robot ou un objet.

Ce bloc demande une boussole étalonnée (voir [Calibration](#calibration)). Le bloc **direction de la boussole**, lui, donne toujours la direction du cap à plat.

Ce programme écrit les deux caps dans la console deux fois par seconde, et lance un étalonnage de 12 secondes sur un appui sur MENU :

<Blocs sample="boussole/inclinee" alt="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, écrire Boussole prête dans la console ; répéter indéfiniment, si le bouton Menu a été appuyé, étalonner la boussole pendant 12 s et écrire le résultat dans la console, affecter à a_plat le cap de la boussole, affecter à compense le cap de la boussole compensé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" />

En penchant la carte sans la tourner, le cap à plat change alors que le cap compensé reste à peu près le même. Plus de détails, dont ce que coûte la lecture de l'accéléromètre, dans [Carte tenue inclinée](../../micropython/capteurs/boussole.md#carte-tenue-inclinée) en MicroPython.

## Le champ magnétique

Le bloc **champ magnétique** donne la mesure en microteslas. Le champ terrestre vaut de 25 à 65 µT, mais la carte elle-même ajoute le sien, souvent plus fort : c'est ce que corrige l'étalonnage. Approcher un aimant de la carte fait monter l'intensité.

## Avec le pilote LIS2MDL

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote LIS2MDL donne accès à ce qu'elle ne propose pas, comme la calibration en deux dimensions et le champ brut. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote LIS2MDL](../../micropython/capteurs/boussole.md#avec-le-pilote-lis2mdl).

## Voir aussi

- La même page [en MicroPython](../../micropython/capteurs/boussole.md) et [en Arduino](../../arduino/capteurs/boussole.md).
- [Boussole en MicroPython](../../micropython/capteurs/boussole.md) : la carte tenue inclinée, le nord géographique et le pilote LIS2MDL.
