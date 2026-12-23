---
title: Les blocs qui tombent
sidebar_position: 14
description: 'Pencher pour déplacer, secouer pour tourner : un Tetris à incliner.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets Tetris -->

# Les blocs qui tombent

Des pièces de quatre carrés tombent dans une grille : les ranger pour former des lignes complètes, qui disparaissent et rapportent des points. Pencher la carte à gauche ou à droite déplace la pièce, la secouer ou appuyer sur B la fait tourner, et A la lâche d'un coup.

<!-- cspell:disable-next-line -->

**Ce qu'on observe** : l'écran affiche `BLOCS TOMBANTS` et les commandes : `Pencher=bouger`, `Secouer=tourner`, `B=tourner`, `A=lacher` (lâcher), puis `A pour jouer`. Un appui sur le bouton A lance la partie, dans une grille de 10 × 20 cases. Une silhouette gris foncé montre où la pièce va se poser. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score (`PTS`), le niveau (`NIV`), le nombre de lignes (`LIG`) et la pièce suivante (`SUI`). Quand une nouvelle pièce n'a plus la place d'entrer, l'écran affiche `FIN DE`, `PARTIE`, le score après `PTS:` et `B=rejouer` : B relance une partie.

Après la ligne de la bibliothèque qui donne la release de la carte, le programme n'écrit rien dans la console, sauf si l'ISM330DL ne répond pas.

```cpp file=.external/arduino-steami-sample/examples/ism330dl/falling-blocks/falling-blocks.ino

```

**Comment ça marche** : `screen.begin()` vient en premier dans `setup()`, tant que la mémoire est encore libre (voir [Écran](/docs/software/arduino/explorer/ecran)). Si l'ISM330DL ne répond pas, le programme écrit `ISM330DL absent.` dans la console, le titre `Blocs tombants` et, en rouge, `ISM330DL` et `absent` sur l'écran, puis s'arrête.

Les boutons A et B sont lus directement sur leurs broches, `A_BUTTON` et `B_BUTTON`, avec `digitalRead()` : ils sont actifs à l'état bas, avec la résistance de tirage interne (`INPUT_PULLUP`). Sans `SteamiButtons`, un appui ne compte que si le bouton est encore enfoncé au moment de la lecture. Sur l'écran de départ, le programme lit A toutes les 50 ms, puis attend encore 200 ms après l'appui, pour ne pas le compter deux fois. Il prépare le tirage des pièces avec `randomSeed(micros())` à l'instant de cet appui, qui change à chaque fois : les pièces ne sont pas les mêmes d'une partie à l'autre.

À chaque tour de boucle, toutes les 30 ms (`LOOP_MS`) plus le temps du dessin, le programme lit l'accélération une fois et s'en sert de deux façons :

- **Pencher** : si l'axe y dépasse +0,35 g (`TILT_THRESHOLD_G`), soit une pente de 20° environ, la pièce va d'une colonne vers la droite, et en dessous de −0,35 g d'une colonne vers la gauche : elle va vers le bord qui descend. Un déplacement au plus toutes les 180 ms : en gardant la carte penchée, la pièce avance de colonne en colonne.
- **Secouer** : si la longueur du vecteur accélération, √(x² + y² + z²), dépasse 1,8 g (`SHAKE_THRESHOLD_G`), la pièce tourne d'un quart de tour. Au repos, cette longueur vaut environ 1 g : seule une secousse franche la fait monter au-dessus de 1,8 g, sous le plafond de 2 g par axe de la plage du pilote. Une rotation au plus toutes les 400 ms, et le bouton B partage ce délai.

Le bouton A, s'il est enfoncé, pose aussitôt la pièce là où se trouve sa silhouette, puis le programme fait une pause de 150 ms. Garder A enfoncé lâche donc aussi les pièces suivantes, l'une après l'autre. Le bouton B tourne la pièce, puis le programme fait la même pause. Une rotation qui ferait sortir la pièce de la grille ou chevaucher une case occupée est refusée : la pièce garde sa position.

Les pièces sont les sept formes de quatre carrés : la barre, le carré, la bosse, les deux marches et les deux crochets. Chacune apparaît en haut, au milieu de la grille. Elle descend d'une case toutes les 600 ms ; quand elle ne peut plus descendre, elle se fixe, les lignes complètes disparaissent, les lignes du dessus descendent, et la pièce suivante, tirée au hasard, apparaît en haut. Une ligne rapporte 100 points, deux lignes d'un coup 300, trois 500 et quatre 800, multipliés par le niveau. Le niveau monte de 1 toutes les 10 lignes, et chaque niveau accélère la chute de 50 ms, jusqu'à une case toutes les 100 ms à partir du niveau 11. Le panneau n'affiche que les cinq premiers chiffres du score.

Chaque tour refait toute l'image, puis `show()` l'envoie d'un coup. Les dimensions sont écrites pour l'écran de 128 pixels et mises à l'échelle par `screen.u()` : une case mesure 5 pixels sur les V1a et V1b, 9 pixels sur la V1c, et chaque carré est dessiné un pixel plus petit que sa case. Les pièces sont en orange (barre), vert (carré), jaune (bosse), rouge et bleu (marches), blanc et magenta (crochets) ; l'écran des V1a et V1b les montre en gris des niveaux 10, 12, 14, 8, 6, 15 et 9 sur 15, et la silhouette au niveau 3.

**En MicroPython** : [Les blocs qui tombent](/docs/software/micropython/projets/jeux/falling-blocks), avec la même grille, les mêmes seuils et les mêmes couleurs.

<EssayerExemple id="ism330dl/falling-blocks" source="sample" />

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/arduino/explorer/mouvement/acceleration).
