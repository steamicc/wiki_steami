---
title: Puissance 4
sidebar_position: 13
description: 'Aligner quatre jetons, à deux sur la même carte.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Puissance 4

Jouer à Puissance 4 à deux, sur la même carte. Le premier qui aligne quatre jetons gagne. Le dossier du programme s'appelle `tic-tac-toe`, mais c'est bien un Puissance 4.

**Matériel** : une carte pour deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune sont deux gris différents.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Jouer

[![Trois façons de gagner avec quatre jetons : alignés en ligne, en colonne ou en diagonale](/img/diagrams/projet-puissance4.svg)](pathname:///img/diagrams/projet-puissance4.svg)

1. Appuyer sur le **bouton MENU** pour commencer. Le joueur Croix, en rouge, joue le premier.
2. Choisir une colonne : **bouton A** vers la droite, **bouton B** vers la gauche.
3. Appuyer sur le **bouton MENU** pour lâcher le jeton : il tombe au plus bas de la colonne.
4. Passer la carte au joueur Rond, en jaune. Continuer chacun son tour.
5. À la fin, appuyer sur le **bouton MENU** pour rejouer.

Si la colonne est pleine, rien ne se passe : choisir une autre colonne.

## À l'écran

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1b.webp)

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/projets/tic-tac-toe-video.webm" poster="/img/software/micropython/projets/tic-tac-toe-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : le menu, les croix et les ronds lâchés tour à tour dans les colonnes, quatre croix alignées, puis l'écran Croix gagne !"></video>

</Release>
</ReleaseTabs>

Le plateau de 7 colonnes et 6 lignes, avec un curseur sur la colonne choisie. À la fin, « Croix gagne ! », « Rond gagne ! » ou « Égalité ! » si le plateau est plein.

## Le programme

```python file=.external/micropython-steami-sample/examples/activites/tic-tac-toe/main.py simuler consigne="MENU pour commencer. A et B choisissent la colonne, MENU lâche le jeton. Chacun son tour."

```

## Comprendre le programme

- **Comment le jeton trouve-t-il sa place ?** Le programme regarde la colonne en partant du bas et s'arrête à la première case vide.
- **Comment trouver le gagnant ?** Il part de chaque jeton et regarde les trois suivants dans quatre directions : en ligne, en colonne et le long des deux diagonales. Quatre jetons pareils, et la partie est gagnée.
- **Et si personne ne gagne ?** Quand le plateau est plein, la partie est finie : égalité.

**Dossier** : <LienSample id="activites/tic-tac-toe" />.

**En Arduino** : [Puissance 4](/docs/software/arduino/projets/jeux/tic-tac-toe).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
