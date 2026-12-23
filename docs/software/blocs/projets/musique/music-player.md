---
title: 'Un lecteur de musique'
sidebar_position: 9
description: 'Quatre airs, un par flèche.'
---

<!-- cspell:ignore Korobeïniki -->

# Un lecteur de musique

Chaque flèche de la croix joue un air : Au clair de la lune en haut, Frère Jacques à droite, l'Ode à la joie en bas, Korobeïniki à gauche.

![Écran rond de la carte : Musique, Choisir, avec la croix](/img/software/blocs/ecrans/musique.webp)

<Blocs sample="mcp23009e/music-player" alt="Programme en blocs : répéter indéfiniment : afficher l'accueil, attendre un appui, puis selon la flèche appeler jouer avec un titre, une liste de notes et une liste de durées ; définir jouer avec titre, notes et durees : écrire le titre, puis pour chaque rang jouer la note pendant sa durée et attendre 1,3 fois cette durée ; définir accueil" />

Un air est fait de deux listes de même longueur : les **notes**, en hertz, et leurs **durées**, en millisecondes. La boucle compte les rangs et lit les deux listes au même rang.

La pause dure 1,3 fois la note : un court silence sépare ainsi deux notes identiques.

**Défi** : jouer les airs une octave plus haut.

<details>
<summary>Une solution</summary>

Une octave double la fréquence : dans **jouer**, multiplier la note par 2.

</details>

**Différence avec MicroPython** : le programme en texte joue des musiques de jeux vidéo. Voir la page [en MicroPython](/docs/software/micropython/projets/musique/music-player).

**Pour comprendre** : [Buzzer](/docs/software/blocs/explorer/son/buzzer).
