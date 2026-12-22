---
title: Mouvement
sidebar_position: 4
description: Lire l'accélération, la vitesse de rotation, l'orientation et la chute de la carte STeaMi avec les blocs.
sidebar_label: Mouvement et boussole
---

# Mouvement : accéléromètre et gyroscope

| Bloc (Capteurs › STeaMi)                                        | Ce qu'il donne                                                                                                         |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **[ISM330DL] accélération …**, choix **accélération X, Y ou Z** | l'accélération sur un axe, en g (1 g : la pesanteur)                                                                   |
| **[ISM330DL] accélération …**, choix **gyroscope X, Y ou Z**    | la vitesse de rotation autour d'un axe, en °/s                                                                         |
| **[…] valeurs des 3 axes**                                      | la liste des trois axes de l'accéléromètre, du gyroscope ou du magnétomètre                                            |
| **[…] force totale**                                            | la norme de l'accélération, en g, ou du champ magnétique, en µT                                                        |
| **[ISM330DL] orientation de la carte**                          | un texte : `SCREEN_UP` (à plat, écran vers le haut), `SCREEN_DOWN`, `TOP_EDGE_DOWN` (dressée sur un bord)… ou `MOVING` |
| **[ISM330DL] la carte est …**                                   | vrai quand la carte a l'orientation choisie, par exemple **écran vers le haut**                                        |
| **[ISM330DL] carte secouée (seuil … g)**                        | vrai quand l'accélération dépasse le seuil, 2 g par défaut                                                             |
| **[ISM330DL] carte en chute libre (seuil … g)**                 | vrai pendant une chute, quand l'accélération passe sous le seuil, 0,3 g par défaut                                     |

## Lire l’accélération et la vitesse de rotation

Ce programme affiche l'accélération sur l'axe z, arrondie à deux décimales, et l'orientation :

<Blocs sample="mouvement/imu" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Accélération, afficher la valeur arrondie de l'accélération Z avec 2 décimales en g, afficher le sous-titre orientation de la carte, actualiser l'écran, écrire l'orientation dans la console, attendre 500 millisecondes" />

Carte posée à plat, écran vers le haut :

![Écran rond de 240 pixels d'une V1c : Accélération en titre, -0.99 g au centre, SCREEN_UP en bas](/img/software/blocs/mouvement-acceleration-v1c.webp)

## Orientation et chute

Ce programme joue un son aigu quand la carte tombe. Une chute de quelques centimètres sur un coussin suffit. Pendant la chute, la carte ne mesure presque plus la pesanteur : le bloc **[ISM330DL] carte en chute libre (seuil 0.3 g)** devient vrai quand l'intensité passe sous 0,3 g.

<Blocs sample="mouvement/chute" alt="Programme en blocs : répéter indéfiniment, si carte en chute libre avec un seuil de 0,3 g, jouer 880 Hz pendant 300 ms" />

## Avec le pilote ISM330DL

Les blocs passent par la couche `steami`, qui choisit le composant de la carte. Le pilote ISM330DL donne accès à ce qu'elle ne propose pas, comme les plages de mesure, les jeux qui se pilotent en penchant la carte. Il n'a pas de bloc : il se programme en MicroPython, voir [Avec le pilote ISM330DL](../../../micropython/explorer/mouvement/index.md#avec-le-pilote-ism330dl).

## Voir aussi

- La même page [en MicroPython](../../../micropython/explorer/mouvement/index.md) et [en Arduino](../../../arduino/explorer/mouvement/index.md).
- [Mouvement en MicroPython](../../../micropython/explorer/mouvement/index.md) : les axes de la carte et le pilote ISM330DL.
