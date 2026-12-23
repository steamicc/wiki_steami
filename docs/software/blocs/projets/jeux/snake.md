---
title: Snake
sidebar_position: 11
description: 'Le serpent grandit dans un écran rond, sans coins où se cacher.'
---

<!-- cspell:ignore activites projets -->

# Snake

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte.

Boutons : MENU démarre la partie et la relance après la partie perdue, A fait tourner le serpent à droite, B à gauche. Le score s'affiche en bas. La première pomme n'apparaît jamais sous le serpent, le serpent peut entrer dans la case que sa queue quitte au même moment, et la partie s'arrête s'il remplit tout le cercle. Il n'y a pas de pause.

<Blocs sample="activites/snake" alt="Programme en blocs : des fonctions ecran_menu qui affiche SERPENT ROND, MENU : jouer et A/B : tourner puis attend un appui sur MENU, dans_cercle qui dit si une case est dans le cercle, dessiner_case qui dessine un carré plein d'une case de la grille de 32 × 32, dans_serpent qui cherche une case dans la liste du serpent, nouvelle_pomme qui tire une case au hasard dans le cercle hors du serpent, partie et ecran_fin ; la fonction partie place le serpent au centre, répète tant que fin est faux : A tourne d'un quart de tour à droite, B à gauche, la tête avance d'une case, quitter le cercle ou toucher son corps met fin à la partie, sinon la tête est ajoutée, et la queue retirée sauf quand la pomme est mangée, ce qui ajoute 1 au score et tire une nouvelle pomme ; puis un rectangle noir plein efface l'image, le score est dessiné en bas, chaque case du serpent en blanc et la pomme en rouge, l'écran est actualisé et la boucle attend 150 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes de la grille, le nombre de cases du cercle compté par deux boucles, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : le serpent est une liste de numéros de cases, `y * 32 + x`, de la queue à la tête, et « la case est-elle dans le serpent ? » est une fonction qui parcourt la liste. Une partie s'arrête par une variable `fin`. L'image est effacée par un rectangle noir plein plutôt que par le bloc **effacer l'écran**, qui ferait clignoter l'écran. Les cases sont placées en unités de 128 pixels, sur toute la largeur de l'écran, et se touchent. Les sous-titres sont en gris foncé, la couleur par défaut du bloc. Voir [Snake en MicroPython](/docs/software/micropython/projets/jeux/snake).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
