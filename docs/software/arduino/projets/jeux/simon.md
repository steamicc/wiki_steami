---
title: Le jeu de Simon
sidebar_position: 10
description: "Répéter au D-PAD une suite de couleurs qui s'allonge."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets simon -->

# Le jeu de Simon

Retenir une suite de couleurs de plus en plus longue, puis la refaire avec la croix.

**Matériel** : la carte seule.

## Jouer

[![Manche 1 : une direction, haut. Manche 2 : haut, puis droite. Manche 3 : haut, droite, bas. À chaque manche réussie, la même suite recommence avec une direction de plus](/img/diagrams/projet-simon.svg)](pathname:///img/diagrams/projet-simon.svg)

1. Regarder la LED : elle montre une première couleur.
2. Appuyer sur la direction de la croix qui correspond :

   | Couleur de la LED | Direction de la croix |
   | ----------------- | --------------------- |
   | rouge             | haut                  |
   | vert              | bas                   |
   | bleu              | droite                |
   | blanc             | gauche                |

3. La LED montre la même suite, avec une couleur de plus. La refaire en entier, dans l'ordre.
4. Continuer jusqu'à la première erreur : une nouvelle partie commence alors.

Il n'y a pas de limite de temps pour répondre.

## Dans la console

Après chaque suite réussie, la console écrit « Bravo ! » et le score. Après une erreur, elle écrit « Perdu ! » et le score final. Le score est le nombre de suites réussies.

## Le croquis

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/simon/simon.ino

```

<EssayerExemple id="mcp23009e/simon" source="sample" />

## Comprendre le croquis

- **Comment le croquis retient-il la suite ?** Dans un tableau, `sequence`. Chaque manche réussie y ajoute une direction, tirée au hasard.
- **Pourquoi la LED s'éteint-elle entre deux couleurs ?** Sans cette pause de 0,2 seconde, deux fois la même couleur ressembleraient à une seule, plus longue.
- **Et si le bouton reste enfoncé ?** Il compte une seule fois. `wait_for_button()` attend qu'il soit relâché avant de rendre sa direction.

**En MicroPython** : [Le jeu de Simon](/docs/software/micropython/projets/jeux/simon) écrit la suite dans la console, sans la LED, et s'arrête à la première erreur.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
