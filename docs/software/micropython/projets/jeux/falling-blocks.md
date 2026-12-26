---
title: Les blocs qui tombent
sidebar_position: 14
description: 'Pencher pour déplacer, secouer pour tourner : un Tetris à incliner.'
---

<!-- cspell:ignore activites projets Tetris -->

# Les blocs qui tombent

Ranger des pièces qui tombent pour remplir des lignes entières. Une ligne pleine disparaît et rapporte des points.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Jouer

[![Pencher la carte déplace la pièce, le bouton B la fait tourner, le bouton A la fait tomber d'un coup. Une ligne pleine disparaît et ce qui est au-dessus descend](/img/diagrams/projet-blocs.svg)](pathname:///img/diagrams/projet-blocs.svg)

1. Appuyer sur le **bouton A** pour commencer.
2. Pencher la carte à gauche ou à droite pour déplacer la pièce.
3. Secouer la carte, ou appuyer sur le **bouton B**, pour la faire tourner.
4. Appuyer sur le **bouton A** pour la lâcher d'un coup. Un appui bref suffit : garder le bouton enfoncé lâche aussi les suivantes.
5. La partie s'arrête quand une nouvelle pièce n'a plus la place d'entrer. Appuyer sur le **bouton B** pour rejouer.

## À l'écran

<video src="/img/software/micropython/projets/falling-blocks-video.webm" poster="/img/software/micropython/projets/falling-blocks-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : l'écran d'accueil, des pièces rangées en inclinant la carte et en les tournant avec le bouton B, deux lignes remplies, puis la pile monte jusqu'en haut et l'écran FIN DE PARTIE s'affiche"></video>

La grille compte 10 colonnes et 20 lignes. Une silhouette grise montre où la pièce va se poser. À droite :

- `PTS` : les points ;
- `NIV` : le niveau ;
- `LIG` : le nombre de lignes remplies ;
- `SUI` : la pièce suivante.

## Le programme

```python file=.external/micropython-steami-sample/examples/ism330dl/falling-blocks/main.py simuler consigne="Appuyer sur A pour commencer. Inclinaison gauche / droite déplace la pièce, B la tourne, A la lâche d'un coup."

```

## Comprendre le programme

- **Comment la carte sent-elle une secousse ?** L'accéléromètre mesure 1 g quand la carte ne bouge pas. Une secousse franche dépasse 1,8 g : la pièce tourne.
- **Pourquoi une pièce refuse-t-elle parfois de tourner ?** Avant chaque mouvement, le programme vérifie que les quatre carrés restent dans la grille, sur des cases vides. Sinon, la pièce garde sa position.
- **Combien rapporte une ligne ?** Une ligne donne 100 points, deux d'un coup 300, trois 500 et quatre 800, multipliés par le niveau. Mieux vaut donc en remplir plusieurs à la fois.
- **Pourquoi le jeu accélère-t-il ?** Le niveau monte toutes les 10 lignes. Au début, la pièce descend d'une case toutes les 600 millisecondes ; chaque niveau retire 50 millisecondes.

**Dossier** : <LienSample id="ism330dl/falling-blocks" />.

**En Arduino** : [Les blocs qui tombent](/docs/software/arduino/projets/jeux/falling-blocks).

**Pour comprendre** : [Accélération et vitesse de rotation](/docs/software/micropython/explorer/mouvement/acceleration).
