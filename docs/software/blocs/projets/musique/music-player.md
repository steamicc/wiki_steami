---
title: 'Un lecteur de musique'
sidebar_position: 9
description: 'Quatre airs, un par flèche.'
---

<!-- cspell:ignore Korobeïniki -->

# Un lecteur de musique

Choisir un air connu avec la croix et l'écouter sur le buzzer.

**Matériel** : la carte seule.

## Écouter

[![Une mélodie est une suite de notes. Chaque note a une fréquence, qui fait sa hauteur, et une durée. Un court silence sépare les notes](/img/diagrams/projet-notes.svg)](pathname:///img/diagrams/projet-notes.svg)

1. Appuyer sur une direction de la croix :

   | Direction | Air                 |
   | --------- | ------------------- |
   | haut      | Au clair de la lune |
   | droite    | Frère Jacques       |
   | bas       | L'Ode à la joie     |
   | gauche    | Korobeïniki         |

2. Écouter jusqu'au bout, puis choisir le suivant.

## À l'écran

<video src="/img/software/blocs/projets/music-player-video.webm" poster="/img/software/blocs/projets/music-player-video.webp" autoPlay loop muted playsInline width="640" style={{maxWidth: '100%', borderRadius: '12px'}} aria-label="Vidéo de la carte : une flèche de la croix lance Frère Jacques, une autre Clair de lune, puis l'écran invite à choisir de nouveau"></video>

L'invitation à choisir, puis le titre de l'air pendant qu'il joue.

## Le programme

<Blocs sample="mcp23009e/music-player" alt="Programme en blocs : répéter indéfiniment : afficher l'accueil, attendre un appui, puis selon la flèche appeler jouer avec un titre, une liste de notes et une liste de durées ; définir jouer avec titre, notes et durees : écrire le titre, puis pour chaque rang jouer la note pendant sa durée et attendre 1,3 fois cette durée ; définir accueil" />

## Comprendre le programme

- **Comment un air est-il écrit ?** Avec deux listes de même longueur : les **notes**, en hertz, et leurs **durées**, en millisecondes. La première note va avec la première durée, et ainsi de suite.
- **Pourquoi attendre plus longtemps que la note ?** Le programme attend 1,3 fois sa durée. Ce petit silence sépare deux notes identiques, qui sinon n'en feraient qu'une.

**Défi** : jouer les airs une octave plus haut.

<details>
<summary>Une solution</summary>

Une octave double la fréquence : dans **jouer**, multiplier la note par 2.

</details>

**Différence avec MicroPython** : le programme en texte joue des musiques de jeux vidéo. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/music-player).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
