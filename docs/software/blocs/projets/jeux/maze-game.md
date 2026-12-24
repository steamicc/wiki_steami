---
title: 'Le labyrinthe'
sidebar_position: 15
description: 'Incliner la carte pour trouver la sortie.'
---

# Le labyrinthe

Traverser un labyrinthe en penchant la carte. Il change à chaque partie.

**Matériel** : la carte seule.

## Jouer

[![Pencher la carte à droite fait avancer le joueur d'une case vers la droite, si aucun mur ne bloque. Entre le départ et l'arrivée, il existe un seul chemin sans détour](/img/diagrams/projet-labyrinthe.svg)](pathname:///img/diagrams/projet-labyrinthe.svg)

1. Tenir la carte à plat et attendre que le labyrinthe s'affiche.
2. Pencher la carte : le carré jaune, en haut à gauche, avance vers le côté le plus bas. La remettre à plat l'arrête.
3. L'amener jusqu'au carré vert, dans le coin opposé, en faisant le moins de pas possible.
4. Comparer son nombre de pas au minimum possible.

## À l'écran

<video src="/img/software/blocs/projets/maze-game-video.webm" poster="/img/software/blocs/projets/maze-game-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le labyrinthe se creuse, le carré jaune suit les couloirs quand la carte s'incline, puis l'écran Sorti ! donne le nombre de pas"></video>

Les murs en gris, le joueur en jaune, la sortie en vert. À la fin, « Sorti ! », le nombre de pas et le minimum possible.

## Le programme

<Blocs sample="ism330dl/maze-game" alt="Programme en blocs : répéter indéfiniment : remplir la grille de murs, creuser le labyrinthe, placer le joueur et la sortie ; tant que le joueur n'est pas sorti, lire la direction de l'inclinaison, avancer d'une case si elle est libre et compter un pas ; ensuite afficher Sorti !, le nombre de pas et le minimum ; définir dessiner_case, ouvrir, remplir, creuser et direction" />

## Comprendre le programme

- **Comment ranger le labyrinthe ?** Dans une liste de 169 cases, 13 par ligne : 1 pour un mur, 0 pour un passage, 2 pour le bord. Avancer à droite ajoute 1 au numéro de la case, descendre ajoute 13.
- **Comment le creuser au hasard ?** Le programme avance de deux cases en deux cases, dans une direction tirée au sort. Bloqué, il revient sur ses pas grâce à la liste `pile`, jusqu'à trouver un nouveau passage.
- **Est-on sûr de pouvoir sortir ?** Oui : tout est relié, et il n'y a qu'un seul chemin entre deux cases.
- **D'où vient le minimum ?** En creusant, la liste `distances` compte les pas depuis le départ. Celle de la sortie est le plus petit nombre de pas possible.

**Défi** : sonner quand le joueur touche un mur.

<details>
<summary>Une solution</summary>

Ajouter un **sinon si** au bloc qui déplace le joueur : si **mouvement ≠ 0**, jouer 200 Hz pendant 50 ms.

</details>

**Différence avec MicroPython** : le programme en texte cherche le plus court chemin après coup, avec l'algorithme de Dijkstra. Voir la page [en MicroPython](/docs/software/micropython/projets/jeux/maze-game).

**Pour comprendre** : [Accélération](/docs/software/blocs/explorer/mouvement/acceleration).
