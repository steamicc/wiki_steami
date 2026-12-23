---
title: 'Le labyrinthe'
sidebar_position: 15
description: 'Incliner la carte pour trouver la sortie.'
---

# Le labyrinthe

La carte creuse un labyrinthe, différent à chaque partie. L'incliner déplace le carré jaune, case par case, jusqu'au carré vert.

![Écran rond de la carte : un labyrinthe gris, un carré jaune en haut à gauche et un carré vert en bas à droite](/img/software/blocs/ecrans/labyrinthe.webp)

<Blocs sample="ism330dl/maze-game" alt="Programme en blocs : répéter indéfiniment : remplir la grille de murs, creuser le labyrinthe, placer le joueur et la sortie ; tant que le joueur n'est pas sorti, lire la direction de l'inclinaison, avancer d'une case si elle est libre et compter un pas ; ensuite afficher Sorti !, le nombre de pas et le minimum ; définir dessiner_case, ouvrir, remplir, creuser et direction" />

Le labyrinthe est une liste de 169 cases : 1 pour un mur, 0 pour un passage, 2 pour le bord. Avancer d'une case à droite ajoute 1 au numéro, descendre ajoute 13.

Pour creuser, la carte avance au hasard de deux cases en deux cases. Bloquée, elle revient sur ses pas grâce à la liste `pile`, jusqu'à trouver un nouveau passage. Il n'y a ainsi qu'un seul chemin entre deux cases.

La liste `distances` compte les pas depuis le départ : la distance de la sortie est donc le **minimum** affiché à la fin.

**Défi** : sonner quand le joueur touche un mur.

<details>
<summary>Une solution</summary>

Ajouter un **sinon si** au bloc qui déplace le joueur : si **mouvement ≠ 0**, jouer 200 Hz pendant 50 ms.

</details>

**Différence avec MicroPython** : le programme en texte cherche le plus court chemin après coup, avec l'algorithme de Dijkstra. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/maze-game).

**Pour comprendre** : [Accélération](/docs/software/blocs/explorer/mouvement/acceleration).
