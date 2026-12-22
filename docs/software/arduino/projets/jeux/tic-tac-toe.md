---
title: Puissance 4
sidebar_position: 13
description: 'Aligner quatre jetons, à deux sur la même carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Puissance 4

Malgré son nom, `tic-tac-toe` est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne. Le croquis garde le nom du programme MicroPython.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein ; MENU relance une partie.

Comme dans le programme MicroPython : MENU sur une colonne pleine ne pose rien et laisse la main au même joueur ; un plateau plein sans vainqueur finit la partie ; l'appui qui démarre la partie ne lâche pas de jeton.

**En MicroPython** : [Puissance 4](/docs/software/micropython/projets/jeux/tic-tac-toe).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Puissance 4 au centre et MENU : jouer en bas](/img/software/arduino/activites/tic-tac-toe-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/tic-tac-toe/tic-tac-toe.ino

```

<EssayerExemple id="activites/tic-tac-toe" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
