---
title: Puissance 4
sidebar_position: 13
description: 'Aligner quatre jetons, à deux sur la même carte.'
---

<!-- cspell:ignore activites projets -->

# Puissance 4

Malgré le nom de son dossier, `tic-tac-toe`, le programme est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes limité au disque de l'écran. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne. Les colonnes et les lignes sont numérotées autour du plateau, et un curseur indique la colonne courante.

**Matériel** : une carte et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

Boutons : A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton ; la Croix commence. MENU sur une colonne pleine ne pose rien et laisse la main au même joueur. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein sans vainqueur ; MENU relance une partie.

<Blocs sample="activites/tic-tac-toe" alt="Programme en blocs : des fonctions ecran_menu qui affiche Puissance 4 et MENU : jouer puis attend MENU, case qui lit le jeton d'une case dans la liste plateau de 42 jetons, poser qui recopie la liste en changeant un seul jeton, trait, dessiner_case qui dessine une croix rouge ou un anneau jaune, dessiner_curseur, dessiner_numeros, aligne, vainqueur qui cherche 4 jetons alignés dans les 4 directions, plateau_plein, partie et ecran_fin ; la fonction partie vide le plateau, puis répète tant qu'il n'y a pas de gagnant : un rectangle noir plein efface l'image, les numéros, les jetons et le curseur sont dessinés, l'écran est actualisé, la boucle attend 50 millisecondes, A et B déplacent le curseur, MENU pose le jeton dans la case libre la plus basse de la colonne, cherche un vainqueur ou un plateau plein et passe la main à l'autre joueur ; ecran_fin affiche Croix gagne !, Rond gagne ! ou Égalité !, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes du plateau, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

**Différences avec MicroPython** : les blocs ne lisent ni n'écrivent un élément de liste à un indice calculé. Le plateau est donc une seule liste de 42 jetons, la case (x, y) à la place `y * 7 + x`, lue par la fonction `case` et modifiée par `poser`, qui recopie la liste. Le plateau plein se lit case par case sur la ligne du haut. Pour le dessin, les positions sont en unités de 128 pixels : sur l'écran rond de 240 pixels, le plateau est décalé de 2 pixels vers le haut et vers la gauche, et les cases font 22 ou 23 pixels au lieu de 22. Un trait de la croix est un triangle aplati, doublé une demi-unité plus à droite. Les règles sont les mêmes. Voir [Puissance 4 en MicroPython](/docs/software/micropython/projets/jeux/tic-tac-toe).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
