---
title: Le labyrinthe à incliner
sidebar_position: 15
description: 'Pencher la carte pour trouver la sortie, au plus court.'
---

<!-- cspell:ignore activites projets -->

# Le labyrinthe à incliner

Traverser un labyrinthe en penchant la carte. Il change à chaque partie.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le labyrinthe dans la page.

## Jouer

[![Pencher la carte à droite fait avancer le joueur d'une case vers la droite, si aucun mur ne bloque. Entre le départ et l'arrivée, il existe un seul chemin sans détour](/img/diagrams/projet-labyrinthe.svg)](pathname:///img/diagrams/projet-labyrinthe.svg)

1. Tenir la carte à plat et attendre que le labyrinthe s'affiche.
2. Pencher la carte : le cercle blanc, en haut à gauche, avance vers le côté le plus bas. La remettre à plat l'arrête.
3. L'amener jusqu'au cercle gris, dans le coin opposé, en faisant le moins de pas possible.
4. Lire son score. Un nouveau labyrinthe commence ensuite tout seul.

## À l'écran

<video src="/img/software/micropython/projets/maze-game-video.webm" poster="/img/software/micropython/projets/maze-game-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'écran d'accueil, le joueur qui suit les couloirs quand la carte s'incline, puis l'écran GAGNE ! et le score"></video>

Les murs en gris clair, le joueur en blanc, l'arrivée en gris. En haut, `P:` donne le nombre de pas joués et `M:` le plus petit nombre possible. À la fin, le score en points.

## Le programme

```python file=.external/micropython-steami-sample/examples/ism330dl/maze-game/main.py simuler consigne="Amener le disque blanc jusqu'au disque gris avec les deux inclinaisons."

```

## Comprendre le programme

- **Comment la carte sent-elle qu'elle penche ?** L'accéléromètre mesure la pesanteur. Au-delà d'une pente de 17 degrés environ (0,3 g), le joueur avance d'une case toutes les 200 millisecondes.
- **Comment fabriquer un labyrinthe au hasard ?** Le programme part d'une grille pleine de murs et creuse un passage au hasard, de case en case. Bloqué, il revient sur ses pas jusqu'à trouver un nouvel endroit où creuser.
- **Est-on sûr de pouvoir sortir ?** Oui : tout est relié, et il existe un seul chemin sans détour entre le départ et l'arrivée.
- **Comment le score est-il calculé ?** Le plus court chemin rapporte 1000 points. Faire deux fois plus de pas que nécessaire en rapporte 500 : les retours en arrière coûtent cher !
- **Pour aller plus loin** : le programme mesure le plus court chemin avec l'algorithme de **Dijkstra**. Trouver le plus court chemin, c'est aussi le travail d'un GPS.

**Dossier** : <LienSample id="ism330dl/maze-game" />.

**En Arduino** : [Le labyrinthe à incliner](/docs/software/arduino/projets/jeux/maze-game).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
