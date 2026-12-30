---
title: Le cap, carte inclinée
sidebar_position: 2
description: "Corriger l'inclinaison avec l'accéléromètre."
---

<!-- cspell:ignore activites projets -->

# Le cap, carte inclinée

![Un bateau penche sur les vagues ; à bord, un personnage garde les yeux sur sa boussole](/img/software/explorer/boussole-inclinee-banniere.webp)

Le cap simple, donné par <Selon vittascience="[LIS2MDL] cap (°), choix cap" makecode="cap de la boussole (°)" />, suppose la carte tenue à plat. Carte penchée, il est faux : en France, une inclinaison de 20° suffit à le fausser d'une trentaine de degrés.

Le choix <Selon vittascience="cap corrigé de l'inclinaison" makecode="carte penchée : oui" /> corrige le cap avec l'accéléromètre. Il suit la même convention : 0° quand le haut de l'écran pointe vers le nord. Carte à plat, les deux caps sont égaux. Penchée jusqu'à 60° environ, la carte garde un cap compensé à peu près stable. Le préférer dès que la carte est tenue à la main pour lire l'écran, ou fixée de biais sur un robot ou un objet.

Ce choix demande une boussole étalonnée (voir [Calibration](/docs/software/blocs/explorer/mouvement/boussole/a-plat#calibration)). Le bloc <Selon vittascience="[LIS2MDL] direction" makecode="direction de la boussole" />, lui, donne toujours la direction du cap à plat.

<MakeCode>

**carte penchée** s'ajoute avec le **+** du bloc **cap de la boussole (°)**.

</MakeCode>

Ce programme écrit les deux caps dans la console deux fois par seconde, et lance un étalonnage de 12 secondes sur un appui sur MENU :

<Blocs sample="boussole/inclinee" alt="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, écrire Boussole prête dans la console ; répéter indéfiniment, si le bouton Menu a été appuyé, calibrer la boussole pendant 12 s et écrire le résultat dans la console, affecter à a_plat le cap, affecter à compense le cap corrigé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" altMakecode="Programme en blocs : une fonction degres qui écrit un cap arrondi suivi de °, ou nan ; au démarrage, si la boussole est prête, écrire Boussole prête dans la console, sinon Pas de boussole et son état ; répéter indéfiniment, si le bouton Menu a été appuyé, calibrer la boussole pendant 12 s et écrire le résultat dans la console, affecter à a_plat le cap, affecter à compense le cap corrigé de l'inclinaison, écrire à plat et compensé avec les deux caps dans la console, attendre 500 millisecondes" />

## Essayer

[![La carte vue de côté, la prise USB vers l'est : à plat, les deux caps valent 90° ; côté USB levé ou baissé de 20°, le cap à plat passe à environ 120° ou 60°, le cap compensé reste près de 90°](/img/diagrams/boussole-inclinee.svg)](pathname:///img/diagrams/boussole-inclinee.svg)

1. Appuyer sur MENU et tourner lentement la carte dans tous les sens pendant 12 secondes, jusqu'à `Calibration terminée. Pencher la carte sans la tourner.`.
2. Poser la carte à plat et la tourner pour que le bord qui porte, au dos, le connecteur USB pointe vers l'est : la console affiche environ `à plat : 90 °   compensé : 90 °`.
3. Lever ce bord d'environ 20°, sans tourner la carte : le cap à plat s'écarte, vers 120 par exemple, alors que le cap compensé reste près de 90.
4. Baisser ce bord d'environ 20° : le cap à plat s'écarte dans l'autre sens, vers 60 par exemple. Le cap compensé bouge peu.

Plus de détails, dont ce que coûte la lecture de l'accéléromètre, dans [Le cap, carte inclinée](/docs/software/micropython/explorer/mouvement/boussole/inclinee) en MicroPython.
