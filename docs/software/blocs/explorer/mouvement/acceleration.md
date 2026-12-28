---
title: Accélération et vitesse de rotation
sidebar_position: 2
description: "L'accélération sur l'écran, avec l'orientation de la carte."
---

<!-- cspell:ignore activites projets -->

# Accélération et vitesse de rotation

![Un personnage file sur une planche à roulettes ; un autre tourne sur un tabouret](/img/software/explorer/mouvement-acceleration-banniere.webp)

Ce programme affiche l'accélération sur l'axe z, arrondie à deux décimales, et l'orientation. La vitesse de rotation se lit avec <Selon vittascience="[ISM330DL] accélération …, choix gyroscope X, Y ou Z" makecode="vitesse de rotation … (°/s)" /> :

<Blocs sample="mouvement/imu" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher le titre Accélération, afficher la valeur arrondie de l'accélération Z avec 2 décimales en g, afficher le sous-titre orientation de la carte, écrire l'orientation dans la console, attendre 500 millisecondes" />

## Essayer

[![À plat, l'écran affiche -0.99 g et SCREEN_UP ; penchée, -0.71 g et MOVING ; debout, 0.01 g et BOTTOM_EDGE_DOWN](/img/diagrams/mouvement-acceleration-blocs.svg)](pathname:///img/diagrams/mouvement-acceleration-blocs.svg)

1. Poser la carte à plat, écran vers le haut : l'écran affiche environ −1 g et `SCREEN_UP`.
2. Redresser lentement la carte, connecteur en bas : le nombre se rapproche de 0. À mi-chemin, l'orientation est `MOVING`, puis `BOTTOM_EDGE_DOWN` quand la carte est debout.
3. Retourner la carte, écran vers le bas : la console écrit `SCREEN_DOWN`. L'axe z vaut alors environ +1 g.

L'écran d'une V1c posée à plat, écran vers le haut :

![Écran rond de 240 pixels d'une V1c : Accélération en titre, -0.99 g au centre, SCREEN_UP en bas](/img/software/blocs/mouvement-acceleration-v1c.webp)
