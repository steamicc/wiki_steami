---
title: Les blocs qui tombent
sidebar_position: 14
description: 'Pencher pour déplacer, secouer pour tourner : un Tetris à incliner.'
---

<!-- cspell:ignore activites projets Tetris -->

# Les blocs qui tombent

Des pièces de quatre carrés tombent dans une grille : les ranger pour former des lignes complètes, qui disparaissent et rapportent des points. Pencher la carte à gauche ou à droite déplace la pièce, la secouer ou appuyer sur B la fait tourner, et A la lâche d'un coup.

<!-- cspell:disable-next-line -->

**Ce qu'on observe** : l'écran affiche `BLOCS TOMBANTS` et les commandes : `Pencher=bouger` (pencher pour déplacer), `Secouer=tourner` (secouer pour tourner), `B=tourner`, `A=lacher`, puis `A pour jouer`. Un appui sur le bouton A lance la partie, dans une grille de 10 × 20 cases. Une silhouette grise montre où la pièce va se poser. Chaque ligne complète disparaît et rapporte des points ; à droite de la grille, l'écran affiche le score (`PTS`), le niveau (`NIV`), le nombre de lignes (`LIG`) et la pièce suivante (`SUI`). Quand une nouvelle pièce n'a plus la place d'entrer, l'écran affiche `FIN DE`, `PARTIE`, le score (`PTS:`) et `B=rejouer` : B relance une partie. Ce programme n'écrit rien dans la console.

```python file=.external/micropython-steami-sample/examples/ism330dl/falling-blocks/main.py

```

**Dossier** : <LienSample id="ism330dl/falling-blocks" />.

**Comment ça marche** : à chaque tour de boucle, environ toutes les 30 ms plus le temps du dessin, le programme lit l'accélération une fois et s'en sert de deux façons :

- **Pencher** : si l'axe y dépasse +0,35 g, soit une pente de 20° environ, la pièce va d'une colonne à droite, et en dessous de −0,35 g d'une colonne à gauche. Un déplacement au plus toutes les 180 ms : en gardant la carte penchée, la pièce avance de colonne en colonne.
- **Secouer** : si la longueur du vecteur accélération, √(x² + y² + z²), dépasse 1,8 g, la pièce tourne d'un quart de tour. Au repos, cette longueur vaut environ 1 g : seule une secousse franche la fait monter au-dessus de 1,8 g, sous le plafond de 2 g par axe de la plage du pilote. Une rotation au plus toutes les 400 ms, et le bouton B partage ce délai.

Les boutons A et B sont lus avec `Buttons.is_pressed()`, de la couche `steami`. Une rotation qui ferait sortir la pièce de la grille ou chevaucher une case occupée est refusée : la pièce garde sa position.

La pièce descend d'une case toutes les 600 ms. Quand elle ne peut plus descendre, elle se fixe, les lignes complètes disparaissent, et une nouvelle pièce, tirée au hasard, apparaît en haut. Une ligne rapporte 100 points, deux lignes d'un coup 300, trois 500 et quatre 800, multipliés par le niveau. Le niveau monte de 1 toutes les 10 lignes, et chaque niveau accélère la chute de 50 ms, jusqu'à une case toutes les 100 ms. Le panneau n'affiche que les cinq premiers chiffres du score.

<!-- cspell:disable-next-line -->

Les couleurs des pièces sont celles de la palette de 16 couleurs de la V1c ; l'écran SSD1327 des V1a et V1b les montre en niveaux de gris. Les dimensions sont écrites pour l'écran de 128 pixels et mises à l'échelle par `ecran.u()` : une case mesure 5 pixels sur les V1a et V1b, 9 pixels sur la V1c.

Ce programme n'a pas de bloc `finally` : après **Arrêter**, l'écran garde la dernière image du jeu.

**En Arduino** : [Les blocs qui tombent](/docs/software/arduino/projets/jeux/falling-blocks).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
