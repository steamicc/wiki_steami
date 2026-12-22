---
title: Le cap, carte inclinée
sidebar_position: 2
description: "Corriger l'inclinaison avec l'accéléromètre."
---

<!-- cspell:ignore activites projets -->

# Le cap, carte inclinée

Le choix **cap** du bloc **[LIS2MDL] cap (°)** suppose la carte tenue à plat. Penchée, elle donne un cap faux : en France, une inclinaison de 20° suffit à le fausser d'une trentaine de degrés.

Le choix **cap corrigé de l'inclinaison** corrige le cap avec l'accéléromètre. Il suit la même convention : 0° quand le haut de l'écran pointe vers le nord. Carte à plat, les deux caps sont égaux. Penchée jusqu'à 60° environ, la carte garde un cap compensé à peu près stable. Le préférer dès que la carte est tenue à la main pour lire l'écran, ou fixée de biais sur un robot ou un objet.

Ce choix demande une boussole étalonnée (voir [Calibration](/docs/software/blocs/explorer/mouvement/boussole/a-plat#calibration)). Le bloc **[LIS2MDL] direction**, lui, donne toujours la direction du cap à plat.

Ce programme écrit les deux caps dans la console deux fois par seconde, et lance un étalonnage de 12 secondes sur un appui sur MENU :

<Blocs sample="boussole/inclinee" alt="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, écrire Boussole prête dans la console ; répéter indéfiniment, si le bouton Menu a été appuyé, calibrer la boussole pendant 12 s et écrire le résultat dans la console, affecter à compense le cap corrigé de l'inclinaison, affecter à a_plat le cap, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" />

En penchant la carte sans la tourner, le cap à plat change alors que le cap compensé reste à peu près le même. Plus de détails, dont ce que coûte la lecture de l'accéléromètre, dans [Le cap, carte inclinée](/docs/software/micropython/explorer/mouvement/boussole/inclinee) en MicroPython.
