---
title: Le labyrinthe à incliner
sidebar_position: 15
description: 'Pencher la carte pour trouver la sortie, au plus court.'
---

<!-- cspell:ignore activites projets -->

# Le labyrinthe à incliner

Pencher la carte pour mener le joueur, un cercle blanc, jusqu'à l'arrivée, un cercle gris. Le labyrinthe change à chaque partie, et le score est de 1000 points pour le plus court chemin.

**Ce qu'on observe** : la console écrit `Le labyrinthe démarre...`. L'écran affiche `LABYRINTHE`, un visage souriant et `Incliner !` pendant deux secondes, puis un labyrinthe de 11 × 11 cases : les murs en gris clair, le joueur dans le coin en haut à gauche, l'arrivée dans le coin opposé. Le joueur avance d'une case à la fois, tant qu'aucun mur ne bloque. Le titre en haut de l'écran compte les pas, `P:` suivi du nombre de pas joués, et donne le plus court chemin, `M:` suivi de sa longueur. À l'arrivée, l'écran affiche `GAGNE !`, le score en points, `Pas :` suivi du nombre de pas et `Meilleur :` suivi du meilleur nombre possible, pendant cinq secondes ; un nouveau labyrinthe commence ensuite.

```python file=.external/micropython-steami-sample/examples/ism330dl/maze-game/main.py

```

**Dossier** : <LienSample id="ism330dl/maze-game" />.

**Comment ça marche** : le labyrinthe est tiré au hasard à chaque partie par un **parcours en profondeur** (_recursive backtracker_) : partant d'une case, le programme creuse un passage vers une case voisine pas encore visitée, choisie au hasard, et revient en arrière quand il n'y en a plus. Le labyrinthe obtenu est parfait : entre deux cases, il existe un seul chemin sans détour. L'algorithme de **Dijkstra** en calcule ensuite la longueur, du départ à l'arrivée : c'est le nombre affiché après `M:`.

Toutes les 200 ms, `read_direction()` lit l'accélération et retient l'axe le plus penché, x ou y, s'il dépasse 0,3 g, soit une pente de 17° environ ; en dessous, le joueur ne bouge pas. Le signe de x est inversé, pour que pencher la carte vers le bord que le pilote appelle haut (`TOP_EDGE_DOWN`) fasse monter le joueur. Chaque pas réussi compte, retours en arrière compris. Le score vaut 1000 points si le joueur n'a pas fait plus de pas que le plus court chemin, sinon 1000 × (plus court chemin / pas joués) : deux fois plus de pas que nécessaire donnent 500 points.

<!-- cspell:disable-next-line -->

La taille des cases est calculée pour que les quatre coins du labyrinthe restent dans l'écran rond : 7 pixels sur l'écran de 128 pixels, 14 pixels sur celui de la V1c. Le titre est écrit par `ecran.title()`, l'écran de départ et celui de la victoire par `ecran.face()`, `ecran.value()` et `ecran.subtitle()` (voir [Écran](/docs/software/micropython/explorer/ecran)).

À l'arrêt, par **Arrêter** ou par Ctrl-C, le programme écrit `Labyrinthe arrêté.` ; son bloc `finally` efface l'écran et met l'ISM330DL en veille.

**En Arduino** : [Le labyrinthe à incliner](/docs/software/arduino/projets/jeux/maze-game).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
