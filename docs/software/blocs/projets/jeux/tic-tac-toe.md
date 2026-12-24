---
title: Puissance 4
sidebar_position: 13
description: 'Aligner quatre jetons, à deux sur la même carte.'
---

<!-- cspell:ignore activites projets -->

# Puissance 4

Jouer à Puissance 4 à deux, sur la même carte. Le premier qui aligne quatre jetons gagne. Le dossier du programme s'appelle `tic-tac-toe`, mais c'est bien un Puissance 4.

**Matériel** : une carte pour deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune sont deux gris différents.

## Jouer

[![Trois façons de gagner avec quatre jetons : alignés en ligne, en colonne ou en diagonale](/img/diagrams/projet-puissance4.svg)](pathname:///img/diagrams/projet-puissance4.svg)

1. Appuyer sur le **bouton MENU** pour commencer. Le joueur Croix, en rouge, joue le premier.
2. Choisir une colonne : **bouton A** vers la droite, **bouton B** vers la gauche.
3. Appuyer sur le **bouton MENU** pour lâcher le jeton : il tombe au plus bas de la colonne.
4. Passer la carte au joueur Rond, en jaune. Continuer chacun son tour.
5. À la fin, appuyer sur le **bouton MENU** pour rejouer.

Si la colonne est pleine, rien ne se passe : choisir une autre colonne.

## À l'écran

<video src="/img/software/blocs/projets/tic-tac-toe-video.webm" poster="/img/software/blocs/projets/tic-tac-toe-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le menu, les croix et les ronds lâchés tour à tour dans les colonnes, quatre croix alignées, puis l'écran Croix gagne !"></video>

Le plateau de 7 colonnes et 6 lignes, avec un curseur sur la colonne choisie. À la fin, « Croix gagne ! », « Rond gagne ! » ou « Égalité ! » si le plateau est plein.

## Le programme

<Blocs sample="activites/tic-tac-toe" alt="Programme en blocs : des fonctions ecran_menu qui affiche Puissance 4 et MENU : jouer puis attend MENU, case qui lit le jeton d'une case dans la liste plateau de 42 jetons, poser qui recopie la liste en changeant un seul jeton, trait, dessiner_case qui dessine une croix rouge ou un anneau jaune, dessiner_curseur, dessiner_numeros, aligne, vainqueur qui cherche 4 jetons alignés dans les 4 directions, plateau_plein, partie et ecran_fin ; la fonction partie vide le plateau, puis répète tant qu'il n'y a pas de gagnant : un rectangle noir plein efface l'image, les numéros, les jetons et le curseur sont dessinés, l'écran est actualisé, la boucle attend 50 millisecondes, A et B déplacent le curseur, MENU pose le jeton dans la case libre la plus basse de la colonne, cherche un vainqueur ou un plateau plein et passe la main à l'autre joueur ; ecran_fin affiche Croix gagne !, Rond gagne ! ou Égalité !, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes du plateau, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

## Comprendre le programme

- **Comment ranger le plateau ?** Dans une seule liste de 42 jetons, ligne après ligne. La case de la colonne `x` et de la ligne `y` a le numéro `y * 7 + x`, car une ligne a 7 cases.
- **Comment le jeton trouve-t-il sa place ?** Le programme cherche la case vide la plus basse de la colonne.
- **Comment trouver le gagnant ?** La fonction `vainqueur` cherche quatre jetons pareils dans quatre directions : en ligne, en colonne et le long des deux diagonales.
- **Et si personne ne gagne ?** Quand la ligne du haut est remplie, le plateau est plein : égalité.

**Différence avec MicroPython** : le plateau est une seule liste de 42 jetons. Les règles sont les mêmes. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/tic-tac-toe).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
