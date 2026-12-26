---
title: Le lecteur de musique
sidebar_position: 9
description: 'Choisir une des quatre mélodies avec le D-PAD.'
---

<!-- cspell:ignore activites projets duree Tetris -->

# Le lecteur de musique

Choisir une musique de jeu vidéo avec la croix et l'écouter sur le buzzer.

**Matériel** : la carte seule.

**Sans carte** : le bouton **Simuler**, au-dessus du programme, lance le lecteur dans la page.

## Écouter

[![Une mélodie est une suite de notes. Chaque note a une fréquence, qui fait sa hauteur, et une durée. Un court silence sépare les notes](/img/diagrams/projet-notes.svg)](pathname:///img/diagrams/projet-notes.svg)

1. Appuyer sur une direction de la croix :

   | Direction | Musique |
   | --------- | ------- |
   | haut      | Tetris  |
   | bas       | Mario   |
   | gauche    | Zelda   |
   | droite    | Pokémon |

2. Écouter jusqu'au bout : chaque mélodie dure de 3 à 5 secondes, et les boutons ne répondent pas pendant ce temps.
3. Choisir la suivante.

## Le programme

```python file=.external/micropython-steami-sample/examples/mcp23009e/music-player/main.py simuler consigne="Activer le son, puis choisir une mélodie avec une flèche de la croix."

```

## Comprendre le programme

- **Comment une mélodie est-elle écrite ?** Note par note, avec deux nombres : la **fréquence** en hertz, qui dit si le son est grave ou aigu, et la **durée** en millisecondes. Une fréquence de 0 est un silence.
- **Pourquoi attendre plus longtemps que la note ?** Le programme attend 1,3 fois sa durée. Ce petit silence sépare deux notes identiques, qui sinon n'en feraient qu'une.
- **Pourquoi les boutons ne répondent-ils pas pendant la musique ?** Pendant une attente, la carte ne fait rien d'autre. Elle ne regarde les boutons qu'une fois la mélodie finie.

**Dossier** : <LienSample id="mcp23009e/music-player" />.

**En Arduino** : [Le lecteur de musique](/docs/software/arduino/projets/musique/music-player), avec les mêmes mélodies.

**Pour comprendre** : [Buzzer](/docs/software/micropython/explorer/son/buzzer).
