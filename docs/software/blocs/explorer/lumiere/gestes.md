---
title: Détecter les gestes
sidebar_position: 2
description: 'Une main qui passe à gauche, à droite, en haut ou en bas.'
---

<!-- cspell:ignore activites projets -->

# Détecter les gestes

![Une main ouverte, entourée de quatre flèches, entre deux personnages qui la regardent](/img/software/explorer/lumiere-gestes-banniere.webp)

Ce programme affiche en haut de l'écran le geste de la main au-dessus du capteur, et `NONE` quand il n'y en a pas. Il demande une V1a ou une V1b. Le sens des gestes n'a pas encore été vérifié sur une carte.

<Blocs sample="lumiere/gestes" alt="Programme en blocs : répéter indéfiniment effacer l'écran, afficher en titre le geste, actualiser l'écran" />

## Essayer

[![Main qui passe au-dessus du capteur : vers la gauche, LEFT ; vers la droite, RIGHT ; vers le haut, UP ; vers le bas, DOWN](/img/diagrams/lumiere-gestes.svg)](pathname:///img/diagrams/lumiere-gestes.svg)

1. Tenir la carte écran vers soi, connecteur en bas. Le capteur est au-dessus de l'écran, à droite. Sans geste, l'écran affiche `NONE`.
2. Passer la main au-dessus du capteur vers la gauche : l'écran affiche `LEFT`. Vers la droite : `RIGHT`.
3. Passer la main vers le haut de la carte : `UP`. Vers le connecteur : `DOWN`.
4. Regarder l'écran pendant le geste : le nom ne reste qu'un instant, puis `NONE` revient. Si un passage est manqué, recommencer.
