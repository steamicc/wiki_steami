---
title: Le labyrinthe à incliner
sidebar_position: 15
description: 'Pencher la carte pour trouver la sortie, au plus court.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Le labyrinthe à incliner

Faire rouler une bille jusqu'à la sortie d'un labyrinthe, en penchant la carte. Le labyrinthe change à chaque partie.

**Matériel** : la carte seule.

## Jouer

[![Pencher la carte à droite fait avancer le joueur d'une case vers la droite, si aucun mur ne bloque. Entre le départ et l'arrivée, il existe un seul chemin sans détour](/img/diagrams/projet-labyrinthe.svg)](pathname:///img/diagrams/projet-labyrinthe.svg)

1. Tenir la carte à plat et attendre que le labyrinthe s'affiche.
2. Pencher la carte : la bille blanche, en haut à gauche, roule vers le côté le plus bas. La remettre à plat l'arrête.
3. L'amener jusqu'au disque vert, dans le coin opposé, en faisant le moins de pas possible.
4. Lire son score. Un nouveau labyrinthe commence ensuite tout seul.

## À l'écran

<video src="/img/software/arduino/projets/maze-game-video.webm" poster="/img/software/arduino/projets/maze-game-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'écran d'accueil, la bille blanche qui roule entre des murs bleus quand la carte s'incline, puis l'écran GAGNE ! et le score"></video>

Les murs en bleu, la bille en blanc, l'arrivée en vert. À la fin, le score en points, le nombre de pas et le plus petit nombre de pas possible (« Meilleur »). Sur une V1a ou une V1b, les couleurs sont des gris.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/ism330dl/maze-game/maze-game.ino

```

<EssayerExemple id="ism330dl/maze-game" source="sample" />

## Comprendre le croquis

- **Comment la carte sent-elle qu'elle penche ?** L'accéléromètre mesure la pesanteur. Au-delà d'une pente de 17 degrés environ (0,3 g), le joueur avance d'une case toutes les 180 millisecondes.
- **Comment fabriquer un labyrinthe au hasard ?** Le croquis part d'une grille pleine de murs et creuse un passage au hasard, de case en case. Bloqué, il revient sur ses pas jusqu'à trouver un nouvel endroit où creuser.
- **Est-on sûr de pouvoir sortir ?** Oui : tout est relié, et il existe un seul chemin sans détour entre le départ et l'arrivée.
- **Comment le score est-il calculé ?** Le plus court chemin rapporte 1000 points. Faire deux fois plus de pas que nécessaire en rapporte 500 : les retours en arrière coûtent cher !
- **Pour aller plus loin** : `shortestPath()` mesure le plus court chemin par un **parcours en largeur**. Trouver le plus court chemin, c'est aussi le travail d'un GPS.

**En MicroPython** : [Le labyrinthe à incliner](/docs/software/micropython/projets/jeux/maze-game), avec le même labyrinthe de 11 × 11 cases, le même seuil de 0,3 g et le même score sur 1000 points ; le joueur y avance toutes les 200 ms.

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
