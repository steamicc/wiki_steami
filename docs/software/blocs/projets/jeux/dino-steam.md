---
title: Dino Steam
sidebar_position: 12
description: 'Une course sans fin : sauter au-dessus des cactus.'
---

<!-- cspell:ignore activites projets -->

# Dino Steam

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte.

Boutons : MENU démarre la partie, la met en pause (« Pause » s'affiche) et la relance après la partie perdue. A fait un petit saut, B un grand saut. Un appui bref entre deux images n'est pas perdu. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

<Blocs sample="activites/dino-steam" alt="Programme en blocs : des fonctions ecran_menu qui affiche Dino Steam, MENU : jouer et A/B : sauter puis attend MENU, pave qui dessine un rectangle plein en pixels réels, dessiner_steami qui dessine le personnage avec 15 rectangles blancs, dessiner_cactus qui dessine le cactus avec 5 rectangles verts, appui qui dit si un bouton est tenu ou a été appuyé depuis l'image d'avant, partie et ecran_fin ; la fonction partie répète tant que perdu est faux : un rectangle noir plein efface l'image, le sol est dessiné, le cactus avance de vitesse_cactus et, quand il sort à gauche, repart à droite, donne 1 point et accélère la course et la gravité dans des limites ; A donne un petit saut et B un grand saut quand le personnage est au sol ; la gravité change la hauteur, le personnage et le score sont dessinés, et si le personnage touche le cactus à moins de 70 de hauteur, perdu devient vrai, sinon MENU met en pause (Pause, attendre MENU), l'écran est actualisé et la boucle attend 20 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes en unités de 128 pixels et l'échelle de l'écran, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : les deux personnages ne sont pas des images en octets : chaque suite de pixels allumés d'une ligne est un rectangle plein, 15 pour STeaMi et 5 pour le cactus, et le dessin reste le même pixel pour pixel. Le bloc **rectangle** compte en unités de 128 pixels, et la fonction `pave` lui donne des pixels réels. Une partie s'arrête par une variable `perdu`. L'image est effacée par un rectangle noir plein plutôt que par le bloc **effacer l'écran**, qui ferait clignoter l'écran. Les sauts, la gravité, l'accélération et la collision sont les mêmes. Voir [Dino Steam en MicroPython](/docs/software/micropython/projets/jeux/dino-steam).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
