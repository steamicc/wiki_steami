---
title: Le jeu de Simon
sidebar_position: 10
description: "Répéter au D-PAD une suite de directions qui s'allonge."
---

<!-- cspell:ignore activites projets getrandbits reussi -->

# Le jeu de Simon

Retenir une suite de directions de plus en plus longue, puis la refaire avec la croix.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le jeu dans la page.

## Jouer

[![Manche 1 : une direction, haut. Manche 2 : haut, puis droite. Manche 3 : haut, droite, bas. À chaque manche réussie, la même suite recommence avec une direction de plus](/img/diagrams/projet-simon.svg)](pathname:///img/diagrams/projet-simon.svg)

1. Lire la première direction dans la console, par exemple `UP`.
2. Quand `À répéter :` s'écrit, appuyer sur cette direction de la croix.
3. La console écrit la même suite, avec une direction de plus. La refaire en entier, dans l'ordre.
4. Continuer jusqu'à la première erreur : le programme s'arrête. Le relancer pour rejouer.

Il n'y a pas de limite de temps pour répondre. La suite reste écrite dans la console : pour bien jouer, ne pas la relire !

| Dans la console | Direction de la croix |
| --------------- | --------------------- |
| `UP`            | haut                  |
| `DOWN`          | bas                   |
| `LEFT`          | gauche                |
| `RIGHT`         | droite                |

## Dans la console

Après chaque suite réussie, la console écrit « Correct ! » et le score. Après une erreur, elle écrit « Mauvaise séquence ! » et le score final. Le score est le nombre de suites réussies.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/simon/main.py simuler consigne="Lire la suite de directions, puis la refaire sur la croix. Elle s'allonge à chaque fois."

```

## Comprendre le programme

- **Comment le programme retient-il la suite ?** Dans une liste, `sequence`. Chaque manche réussie y ajoute une direction, tirée au hasard.
- **Comment vérifie-t-il la réponse ?** Il parcourt la liste et compare chaque direction attendue au bouton appuyé. À la première différence, `reussi` devient `False` et la partie s'arrête.
- **Et si le bouton reste enfoncé ?** Il compte une seule fois. `attendre_bouton()` attend qu'il soit relâché avant de rendre sa direction.

**Dossier** : <LienSample id="mcp23009e/simon" />.

**En Arduino** : [Le jeu de Simon](/docs/software/arduino/projets/jeux/simon) suit la même règle, mais montre la suite avec les couleurs de la LED RGB, et recommence une partie après une erreur.

**Pour comprendre** : [Boutons et D-PAD](/docs/software/micropython/explorer/led-boutons/boutons).
