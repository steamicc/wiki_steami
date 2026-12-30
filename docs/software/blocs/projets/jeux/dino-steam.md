---
title: Dino Steam
sidebar_position: 12
description: 'Une course sans fin : sauter au-dessus des cactus.'
---

<!-- cspell:ignore activites projets -->

# Dino Steam

Faire sauter le personnage STeaMi par-dessus les cactus, qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : la carte seule.

## Jouer

[![Le bouton A fait un petit saut et le bouton B un grand saut. Pendant ce temps, le cactus avance vers le personnage](/img/diagrams/projet-dino.svg)](pathname:///img/diagrams/projet-dino.svg)

1. Appuyer sur le **bouton MENU** pour commencer.
2. Quand un cactus approche, sauter : petit saut avec le **bouton A**, grand saut avec le **bouton B**.
3. Continuer le plus longtemps possible : la course accélère.
4. Appuyer sur le **bouton MENU** pour faire une pause, ou pour rejouer après avoir perdu.

## À l'écran

<video src="/img/software/blocs/projets/dino-steam-video.webm" poster="/img/software/blocs/projets/dino-steam-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le menu, deux cactus évités, l'un par un petit saut, l'autre par un grand, puis un cactus touché et l'écran PERDU !, Score : 2"></video>

Au démarrage, le titre et les commandes. Pendant la partie, le personnage, le cactus et le score.

## Le programme

<Blocs sample="activites/dino-steam" alt="Programme en blocs : des fonctions ecran_menu qui affiche Dino Steam, MENU : jouer et A/B : sauter puis attend MENU, pave qui dessine un rectangle plein en pixels réels, dessiner_steami qui dessine le personnage avec 15 rectangles blancs, dessiner_cactus qui dessine le cactus avec 5 rectangles verts, appui qui dit si un bouton est tenu ou a été appuyé depuis l'image d'avant, partie et ecran_fin ; la fonction partie répète tant que perdu est faux : un rectangle noir plein efface l'image, le sol est dessiné, le cactus avance de vitesse_cactus et, quand il sort à gauche, repart à droite, donne 1 point et accélère la course et la gravité dans des limites ; A donne un petit saut et B un grand saut quand le personnage est au sol ; la gravité change la hauteur, le personnage et le score sont dessinés, et si le personnage touche le cactus alors qu'il est presque au sol, sous la ligne 70 de l'écran, perdu devient vrai, sinon MENU met en pause (Pause, attendre MENU), l'écran est actualisé et la boucle attend 20 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes en unités de 128 pixels et l'échelle de l'écran, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

## Comprendre le programme

- **Comment le personnage saute-t-il ?** Le bouton lui donne une vitesse vers le haut. À chaque image, la **gravité** diminue un peu cette vitesse : il ralentit, s'arrête en l'air, puis retombe.
- **Quelle différence entre les deux sauts ?** La vitesse de départ. Le grand saut va plus haut, mais dure plus longtemps : le personnage risque de retomber trop tard pour le cactus suivant.
- **Quand la partie est-elle perdue ?** Quand le personnage et le cactus se touchent. Le programme est un peu sévère : frôler le haut du cactus suffit.

**Différence avec MicroPython** : les deux personnages sont dessinés avec des rectangles, et non avec une image. Les règles sont les mêmes. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/dino-steam).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
