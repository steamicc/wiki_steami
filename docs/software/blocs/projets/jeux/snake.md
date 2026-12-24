---
title: Snake
sidebar_position: 11
description: 'Le serpent grandit dans un écran rond, sans coins où se cacher.'
---

<!-- cspell:ignore activites projets -->

# Snake

Guider un serpent pour qu'il mange le plus de pommes possible. Il grandit à chaque pomme, et il devient de plus en plus difficile de ne pas se mordre.

**Matériel** : la carte seule.

## Jouer

[![Le serpent avance vers la droite. Le bouton A le fait tourner à sa droite, donc vers le bas ; le bouton B, à sa gauche, donc vers le haut. Quand il mange une pomme, sa tête avance et sa queue reste : il a une case de plus](/img/diagrams/projet-snake.svg)](pathname:///img/diagrams/projet-snake.svg)

1. Appuyer sur le **bouton MENU** pour commencer. Le serpent avance tout seul.
2. Le faire tourner : à droite avec le **bouton A**, à gauche avec le **bouton B**. C'est la droite et la gauche **du serpent**, pas celles de l'écran.
3. Manger les pommes rouges : chacune donne un point et une case de plus.
4. Éviter le bord du cercle et le corps du serpent : les toucher fait perdre.
5. Appuyer sur le **bouton MENU** pour rejouer. Il n'y a pas de pause.

## À l'écran

<video src="/img/software/blocs/projets/snake-video.webm" poster="/img/software/blocs/projets/snake-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le menu, le serpent qui mange des pommes et grandit, puis il touche le bord et l'écran PERDU !, Score : 6 s'affiche"></video>

Au démarrage, le titre et les commandes. Pendant la partie, le serpent en blanc, la pomme en rouge et, en bas, le score.

## Le programme

<Blocs sample="activites/snake" alt="Programme en blocs : des fonctions ecran_menu qui affiche SERPENT ROND, MENU : jouer et A/B : tourner puis attend un appui sur MENU, dans_cercle qui dit si une case est dans le cercle, dessiner_case qui dessine un carré plein d'une case de la grille de 32 × 32, dans_serpent qui cherche une case dans la liste du serpent, nouvelle_pomme qui tire une case au hasard dans le cercle hors du serpent, partie et ecran_fin ; la fonction partie place le serpent au centre, répète tant que fin est faux : A tourne d'un quart de tour à droite, B à gauche, la tête avance d'une case, quitter le cercle ou toucher son corps met fin à la partie, sinon la tête est ajoutée, et la queue retirée sauf quand la pomme est mangée, ce qui ajoute 1 au score et tire une nouvelle pomme ; puis un rectangle noir plein efface l'image, le score est dessiné en bas, chaque case du serpent en blanc et la pomme en rouge, l'écran est actualisé et la boucle attend 150 millisecondes ; ecran_fin affiche PERDU !, le score, MENU pour et rejouer puis attend MENU ; au démarrage, les constantes de la grille, le nombre de cases du cercle compté par deux boucles, ecran_menu, puis répéter indéfiniment ecran_fin de partie" />

## Comprendre le programme

- **Comment le serpent avance-t-il ?** C'est une liste de cases, de la queue à la tête. À chaque image, le programme ajoute une case devant la tête et retire la dernière de la queue. Tout le corps semble avancer.
- **Comment grandit-il ?** Quand il mange une pomme, sa queue n'est pas retirée : il a une case de plus.
- **Comment ranger une case dans une liste ?** Chaque case a un seul numéro, `y * 32 + x` : 32 cases par ligne, puis la place dans la ligne.
- **Pourquoi certaines cases sont-elles interdites ?** L'écran est rond : les coins de la grille ne se voient pas. La fonction `dans_cercle` les écarte.

**Différence avec MicroPython** : chaque case du serpent a un numéro, au lieu de deux coordonnées. Les règles sont les mêmes. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/snake).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/blocs/explorer/led-boutons/boutons).
