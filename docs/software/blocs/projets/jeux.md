---
title: Jeux et défis
sidebar_position: 1
description: "Trois jeux en blocs pour l'écran rond de la carte STeaMi et ses boutons : Snake, Dino Steam et Puissance 4."
---

import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore activites -->

# Jeux et défis

Trois jeux à l'écran et aux boutons A, B et MENU, avec les [blocs Écran](../explorer/ecran/index.md) et les [blocs Boutons](../explorer/led-boutons/boutons.md). Ils existent aussi [en MicroPython](../../micropython/projets/jeux.md), avec la démo à menus de la carte, qui n'a pas d'équivalent en blocs.

Les jeux calculent en unités de l'écran de 128 pixels et les agrandissent sur l'écran de 240 pixels de la V1c : le même jeu tourne sur les trois releases. Les textes à l'écran sont en français (« MENU : jouer », « PERDU ! »…). Un appui compte une seule fois, même si le bouton reste enfoncé.

:::note Avant de commencer

- Le programme téléversé reste sur la carte et repart à chaque démarrage, même loin de l'ordinateur, sur batterie (voir [Ce que fait Téléverser](../outils/fonctionnement.md#ce-que-fait-téléverser)).
- Chaque jeu démarre sur un écran d'accueil et attend un appui sur MENU.

:::

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Snake {#snake}

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte.

Boutons : MENU démarre la partie et la relance après la partie perdue, A fait tourner le serpent à droite, B à gauche. Le score s'affiche en bas. La première pomme n'apparaît jamais sous le serpent, le serpent peut entrer dans la case que sa queue quitte au même moment, et la partie s'arrête s'il remplit tout le cercle. Il n'y a pas de pause.

<Blocs sample="activites/snake" alt="Programme en blocs : des fonctions ecran_menu qui affiche SERPENT ROND, MENU : jouer et A/B : tourner puis attend un appui sur MENU, dans_cercle qui dit si une case est dans le cercle, dessiner_case qui dessine un carré plein d'une case de la grille de 32 × 32, dans_serpent qui cherche une case dans la liste du serpent, nouvelle_pomme qui tire une case au hasard dans le cercle hors du serpent, partie et ecran_fin ; la fonction partie place le serpent au centre, répète tant que fin est faux : A tourne d'un quart de tour à droite, B à gauche, la tête avance d'une case, quitter le cercle ou toucher son corps met fin à la partie, sinon la tête est ajoutée, et la queue retirée sauf quand la pomme est mangée, ce qui ajoute 1 au score et tire une nouvelle pomme ; puis un rectangle noir plein efface l'image, le score est dessiné en bas, chaque case du serpent en blanc et la pomme en rouge, l'écran est actualisé et la boucle attend 150 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes de la grille, le nombre de cases du cercle compté par deux boucles, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : le serpent est une liste de numéros de cases, `y * 32 + x`, de la queue à la tête, et « la case est-elle dans le serpent ? » est une fonction qui parcourt la liste. Une partie s'arrête par une variable `fin`. L'image est effacée par un rectangle noir plein plutôt que par le bloc **effacer l'écran**, qui ferait clignoter l'écran. Les cases sont placées en unités de 128 pixels, sur toute la largeur de l'écran, et se touchent. Les sous-titres sont en gris foncé, la couleur par défaut du bloc. Voir [Snake en MicroPython](../../micropython/projets/jeux.md#snake).

## Dino Steam {#dino-steam}

Une course sans fin : le personnage STeaMi saute par-dessus des cactus qui arrivent de plus en plus vite. Chaque cactus passé donne un point.

**Matériel** : une carte.

Boutons : MENU démarre la partie, la met en pause (« Pause » s'affiche) et la relance après la partie perdue. A fait un petit saut, B un grand saut. Un appui bref entre deux images n'est pas perdu. Le personnage perd déjà quand son pied passe jusqu'à 3 unités au-dessus du cactus.

<Blocs sample="activites/dino-steam" alt="Programme en blocs : des fonctions ecran_menu qui affiche Dino Steam, MENU : jouer et A/B : sauter puis attend MENU, pave qui dessine un rectangle plein en pixels réels, dessiner_steami qui dessine le personnage avec 15 rectangles blancs, dessiner_cactus qui dessine le cactus avec 5 rectangles verts, appui qui dit si un bouton est tenu ou a été appuyé depuis l'image d'avant, partie et ecran_fin ; la fonction partie répète tant que perdu est faux : un rectangle noir plein efface l'image, le sol est dessiné, le cactus avance de vitesse_cactus et, quand il sort à gauche, repart à droite, donne 1 point et accélère la course et la gravité dans des limites ; A donne un petit saut et B un grand saut quand le personnage est au sol ; la gravité change la hauteur, le personnage et le score sont dessinés, et si le personnage touche le cactus à moins de 70 de hauteur, perdu devient vrai, sinon MENU met en pause (Pause, attendre MENU), l'écran est actualisé et la boucle attend 20 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes en unités de 128 pixels et l'échelle de l'écran, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : les deux personnages ne sont pas des images en octets : chaque suite de pixels allumés d'une ligne est un rectangle plein, 15 pour STeaMi et 5 pour le cactus, et le dessin reste le même pixel pour pixel. Le bloc **rectangle** compte en unités de 128 pixels, et la fonction `pave` lui donne des pixels réels. Une partie s'arrête par une variable `perdu`. Comme dans Snake, l'image est effacée par un rectangle noir plein. Les sauts, la gravité, l'accélération et la collision sont les mêmes. Voir [Dino Steam en MicroPython](../../micropython/projets/jeux.md#dino-steam).

## Puissance 4 {#tic-tac-toe}

Malgré le nom de son dossier, `tic-tac-toe`, le programme est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes limité au disque de l'écran. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne. Les colonnes et les lignes sont numérotées autour du plateau, et un curseur indique la colonne courante.

**Matériel** : une carte et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

Boutons : A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton ; la Croix commence. MENU sur une colonne pleine ne pose rien et laisse la main au même joueur. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein sans vainqueur ; MENU relance une partie.

<Blocs sample="activites/tic-tac-toe" alt="Programme en blocs : des fonctions ecran_menu qui affiche Puissance 4 et MENU : jouer puis attend MENU, case qui lit le jeton d'une case dans la liste plateau de 42 jetons, poser qui recopie la liste en changeant un seul jeton, trait, dessiner_case qui dessine une croix rouge ou un anneau jaune, dessiner_curseur, dessiner_numeros, aligne, vainqueur qui cherche 4 jetons alignés dans les 4 directions, plateau_plein, partie et ecran_fin ; la fonction partie vide le plateau, puis répète tant qu'il n'y a pas de gagnant : un rectangle noir plein efface l'image, les numéros, les jetons et le curseur sont dessinés, l'écran est actualisé, la boucle attend 50 millisecondes, A et B déplacent le curseur, MENU pose le jeton dans la case libre la plus basse de la colonne, cherche un vainqueur ou un plateau plein et passe la main à l'autre joueur ; ecran_fin affiche Croix gagne !, Rond gagne ! ou Égalité !, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes du plateau, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : les blocs ne lisent ni n'écrivent un élément de liste à un indice calculé. Le plateau est donc une seule liste de 42 jetons, la case (x, y) à la place `y * 7 + x`, lue par la fonction `case` et modifiée par `poser`, qui recopie la liste. Le plateau plein se lit case par case sur la ligne du haut. Pour le dessin, les positions sont en unités de 128 pixels : sur l'écran rond de 240 pixels, le plateau est décalé de 2 pixels vers le haut et vers la gauche, et les cases font 22 ou 23 pixels au lieu de 22. Un trait de la croix est un triangle aplati, doublé une demi-unité plus à droite. Les règles sont les mêmes. Voir [Puissance 4 en MicroPython](../../micropython/projets/jeux.md#tic-tac-toe).

## Voir aussi

- Les mêmes jeux [en MicroPython](../../micropython/projets/jeux.md), avec la démo à menus, et [en Arduino](../../arduino/projets/jeux.md).
- [Écran](../explorer/ecran/index.md) : les blocs de dessin, un par un.
- [Entrées et sorties](../explorer/led-boutons/boutons.md) : les blocs des boutons.
