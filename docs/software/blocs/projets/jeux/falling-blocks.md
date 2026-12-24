---
title: 'Les blocs qui tombent'
sidebar_position: 14
description: 'Remplir des lignes en inclinant la carte.'
---

# Les blocs qui tombent

Ranger des pièces qui tombent pour remplir des lignes entières. Une ligne pleine disparaît et rapporte des points.

**Matériel** : la carte seule.

## Jouer

[![Pencher la carte déplace la pièce, le bouton B la fait tourner, le bouton A la fait tomber d'un coup. Une ligne pleine disparaît et ce qui est au-dessus descend](/img/diagrams/projet-blocs.svg)](pathname:///img/diagrams/projet-blocs.svg)

1. Pencher la carte à gauche ou à droite pour déplacer la pièce.
2. Appuyer sur le **bouton B** pour la faire tourner.
3. Appuyer sur le **bouton A** pour la lâcher d'un coup.
4. La partie s'arrête quand une nouvelle pièce n'a plus la place d'entrer. Appuyer sur le **bouton B** pour rejouer.

## À l'écran

<video src="/img/software/blocs/projets/falling-blocks-video.webm" poster="/img/software/blocs/projets/falling-blocks-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : la grille, des pièces rangées en inclinant la carte et en les tournant avec le bouton B, deux lignes remplies, puis la pile monte jusqu'en haut et l'écran Perdu s'affiche"></video>

La grille, de 10 colonnes et 20 lignes, et le score à droite. Chaque ligne remplie vaut un point.

## Le programme

<Blocs sample="ism330dl/falling-blocks" alt="Programme en blocs : au démarrage, affecter à formes la liste des sept pièces ; répéter indéfiniment : vider la grille et le score ; tant que la partie n'est pas perdue, tirer une pièce au hasard et la placer en haut ; tant qu'elle tombe, la déplacer selon l'inclinaison, la tourner avec B, la lâcher avec A, la dessiner, la descendre d'une ligne toutes les 500 millisecondes ou la poser si la place est prise ; à la fin, afficher Perdu et attendre B ; définir place_libre, tourner, dessiner, dessiner_grille et poser" />

## Comprendre le programme

- **Comment ranger une pièce ?** C'est une liste de quatre numéros, ceux de ses carrés dans un tableau de 4 sur 4 : `0, 1, 2, 3` pour la barre, `0, 1, 4, 5` pour le carré.
- **Pourquoi une pièce refuse-t-elle parfois de tourner ?** Avant chaque mouvement, **place_libre** vérifie que les quatre carrés restent dans la grille, sur des cases vides. Sinon, la pièce ne bouge pas, ou se pose.
- **À quoi sert la liste `trace` ?** Elle retient les cases dessinées, pour n'effacer que celles-là. Redessiner les 200 cases à chaque image serait trop lent.

**Défi** : faire tomber les pièces plus vite à chaque ligne remplie.

<details>
<summary>Une solution</summary>

Remplacer 500, dans la condition de chute, par **500 − 50 × score**. Prendre le maximum de cette valeur et de 100 pour garder un jeu possible.

</details>

**Différence avec MicroPython** : le programme en texte donne une couleur à chaque pièce, montre où elle va se poser, annonce la suivante et réagit aussi aux secousses. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/falling-blocks).

**Pour comprendre** : [Les listes](/docs/software/blocs/apprendre/bases/listes).
