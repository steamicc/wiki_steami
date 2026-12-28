---
title: Orientation et chute
sidebar_position: 3
description: 'Savoir comment la carte est posée, détecter une chute libre.'
---

<!-- cspell:ignore activites projets -->

# Orientation et chute

![Le même personnage debout, couché sur le côté, la tête en bas, puis en train de tomber sur un coussin](/img/software/explorer/mouvement-orientation-banniere.webp)

L'orientation est un texte que donne le bloc <Selon vittascience="[ISM330DL] orientation de la carte" makecode="nom de position de la carte" />, par exemple `SCREEN_UP` quand la carte est à plat, écran vers le haut. Le programme de la page [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration) l'affiche.

Ce programme joue un son aigu quand la carte tombe. Pendant la chute, la carte ne mesure presque plus la pesanteur : le bloc <Selon vittascience="[ISM330DL] carte en chute libre (seuil 0.3 g)" makecode="carte en chute libre" /> devient vrai quand l'intensité passe sous 0,3 g.

<Blocs sample="mouvement/chute" alt="Programme en blocs : répéter indéfiniment, si carte en chute libre avec un seuil de 0,3 g, jouer 880 Hz pendant 300 ms" />

## Essayer

[![Carte dans la main : 1 g ; carte en chute : moins de 0,3 g, chute détectée ; carte sur le coussin : de nouveau 1 g](/img/diagrams/mouvement-orientation.svg)](pathname:///img/diagrams/mouvement-orientation.svg)

1. Tenir la carte immobile, puis la pencher : aucun son, elle mesure toujours environ 1 g.
2. La laisser tomber de quelques centimètres sur un coussin : le buzzer joue un son aigu.
3. Recommencer d'un peu plus haut, toujours sur le coussin : la chute dure plus longtemps et se détecte plus facilement.
