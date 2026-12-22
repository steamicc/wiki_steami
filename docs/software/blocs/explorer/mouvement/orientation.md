---
title: Orientation et chute
sidebar_position: 3
description: 'Savoir comment la carte est posée, détecter une chute libre.'
---

<!-- cspell:ignore activites projets -->

# Orientation et chute

L'orientation est un texte que donne le bloc **[ISM330DL] orientation de la carte**, par exemple `SCREEN_UP` quand la carte est à plat, écran vers le haut. Le programme de la page [Accélération et vitesse de rotation](/docs/software/blocs/explorer/mouvement/acceleration) l'affiche.

Ce programme joue un son aigu quand la carte tombe. Une chute de quelques centimètres sur un coussin suffit. Pendant la chute, la carte ne mesure presque plus la pesanteur : le bloc **[ISM330DL] carte en chute libre (seuil 0.3 g)** devient vrai quand l'intensité passe sous 0,3 g.

<Blocs sample="mouvement/chute" alt="Programme en blocs : répéter indéfiniment, si carte en chute libre avec un seuil de 0,3 g, jouer 880 Hz pendant 300 ms" />
