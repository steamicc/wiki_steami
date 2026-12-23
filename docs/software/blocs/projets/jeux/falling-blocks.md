---
title: 'Les blocs qui tombent'
sidebar_position: 14
description: 'Remplir des lignes en inclinant la carte.'
---

# Les blocs qui tombent

Des pièces tombent dans une grille de 10 colonnes sur 20 lignes. Incliner la carte à gauche ou à droite déplace la pièce, B la tourne, A la lâche d'un coup. Une ligne pleine disparaît et rapporte un point.

![Écran rond de la carte : une grille haute, quelques pièces posées au fond et le score à droite](/img/software/blocs/ecrans/blocs-tombants.webp)

<Blocs sample="ism330dl/falling-blocks" alt="Programme en blocs : au démarrage, affecter à formes la liste des sept pièces ; répéter indéfiniment : vider la grille et le score ; tant que la partie n'est pas perdue, tirer une pièce au hasard et la placer en haut ; tant qu'elle tombe, la déplacer selon l'inclinaison, la tourner avec B, la lâcher avec A, la dessiner, la descendre d'une ligne toutes les 500 millisecondes ou la poser si la place est prise ; à la fin, afficher Perdu et attendre B ; définir place_libre, tourner, dessiner, dessiner_grille et poser" />

Une pièce est une liste de quatre numéros, ceux de ses carrés dans un tableau de 4 sur 4 : `0, 1, 2, 3` pour la barre, `0, 1, 4, 5` pour le carré.

Tout repose sur **place_libre** : avant chaque mouvement, elle vérifie que les quatre carrés restent dans la grille, sur des cases vides. Si la réponse est non, la pièce ne bouge pas ou se pose.

La liste `trace` retient les cases dessinées. **dessiner** n'efface que celles-là : redessiner les 200 cases à chaque image serait lent.

**Défi** : faire tomber les pièces plus vite à chaque ligne remplie.

<details>
<summary>Une solution</summary>

Remplacer 500, dans la condition de chute, par **500 − 50 × score**. Prendre le maximum de cette valeur et de 100 pour garder un jeu possible.

</details>

**Différence avec MicroPython** : le programme en texte donne une couleur à chaque pièce, montre où elle va se poser et annonce la suivante. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/falling-blocks).

**Pour comprendre** : [Les listes](/docs/software/blocs/apprendre/bases/listes).
