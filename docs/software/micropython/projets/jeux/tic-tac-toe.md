---
title: Puissance 4
sidebar_position: 13
description: 'Aligner quatre jetons, à deux sur la même carte.'
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Puissance 4

Malgré le nom de son dossier, `tic-tac-toe`, le programme est un Puissance 4 pour deux joueurs : Croix (rouge) contre Rond (jaune), sur un plateau de 7 colonnes et 6 lignes. Le premier qui aligne 4 jetons, en ligne, en colonne ou en diagonale, gagne.

**Matériel** : une carte, V1a, V1b ou V1c, et deux joueurs. Sur une V1a ou une V1b, le rouge et le jaune deviennent deux niveaux de gris.

**Ce qu'on observe** : MENU démarre la partie. A déplace le curseur de colonne vers la droite, B vers la gauche, MENU lâche le jeton ; la Croix commence. MENU sur une colonne pleine ne pose rien et laisse la main au même joueur. L'écran annonce le vainqueur (« Croix gagne ! » ou « Rond gagne ! »), ou « Égalité ! » quand le plateau est plein sans vainqueur ; MENU relance une partie.

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1a v1b">

![Écran rond de 128 pixels d'une V1b : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1b.webp)

</Release>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Puissance 4 au centre et MENU : jouer en bas](/img/software/micropython/activites/tic-tac-toe-v1c.webp)

</Release>
</ReleaseTabs>

```python file=.external/micropython-steami-sample/examples/activites/tic-tac-toe/main.py

```

**Dossier** : <LienSample id="activites/tic-tac-toe" />.

**En Arduino** : [Puissance 4](/docs/software/arduino/projets/jeux/tic-tac-toe).

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
