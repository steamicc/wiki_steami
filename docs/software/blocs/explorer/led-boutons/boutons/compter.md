---
title: Compter les tapes
sidebar_position: 3
description: 'Compter chaque appui sur A et changer la LED verte à chaque fois.'
---

<!-- cspell:ignore activites projets -->

# Compter les tapes

![Deux personnages appuient à toute vitesse sur leur bouton, chacun avec sa pile de jetons, devant un chronomètre](/img/software/explorer/boutons-compter-banniere.webp)

Le bloc **nombre d'appuis sur le bouton …** compte chaque appui depuis la question précédente, même rapide : plusieurs tapes entre deux questions comptent toutes, là où **a été appuyé** n'en voit qu'une.

Ce programme change l'état de la LED verte à chaque appui sur A et écrit dans la console le nombre d'appuis faits depuis la ligne précédente :

<Blocs sample="io/compteur-de-tapes" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre Appuyer sur A, actualiser l'écran ; répéter indéfiniment, si le bouton A a été appuyé, inverser la LED verte et écrire le nombre d'appuis sur le bouton A dans la console, attendre 50 millisecondes" />

## Essayer

[![Premier appui sur A : la LED verte s'allume, la console écrit 1. Deuxième appui : elle s'éteint, la console écrit 1](/img/diagrams/commandes-compter-blocs.svg)](pathname:///img/diagrams/commandes-compter-blocs.svg)

1. Lancer le programme : l'écran affiche « Appuyer sur A ».
2. Appuyer sur le bouton A : la LED verte s'allume, et la console écrit `1`.
3. Appuyer encore : la LED s'éteint, et la console écrit de nouveau `1`. Le compte repart de zéro à chaque question.
4. Appuyer sur un autre bouton : rien ne change.
