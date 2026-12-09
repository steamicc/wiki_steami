---
title: Boutons et D-PAD
sidebar_position: 1
description: Lire les sept boutons de la carte STeaMi avec les blocs, y compris le nombre d'appuis et l'attente d'un appui.
---

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

## Lire les sept boutons

Les blocs de boutons ont un menu qui choisit le bouton : A, B, Menu, et les quatre flèches Haut, Bas, Gauche et Droite.

## Les méthodes

| Bloc                                            | Ce qu'il donne                                                              |
| ----------------------------------------------- | --------------------------------------------------------------------------- |
| **bouton … appuyé ?**                           | vrai tant que le bouton est enfoncé                                         |
| **bouton … a été appuyé ?**                     | vrai si le bouton a été appuyé depuis la dernière question, même brièvement |
| **bouton … a été relâché ?**                    | vrai si le bouton a été relâché depuis la dernière question                 |
| **nombre d'appuis sur le bouton …**             | le nombre d'appuis depuis la dernière question                              |
| **attendre l'appui sur un bouton (délai … ms)** | arrête le programme jusqu'à un appui et donne le nom du bouton              |
| **si le bouton … appuyé alors**                 | exécute les blocs qu'il contient quand le bouton est appuyé                 |

## Attendre un appui

**attendre l'appui sur un bouton (délai … ms)** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne le nom de ce bouton : A, B, MENU, UP, DOWN, LEFT ou RIGHT. Les appuis faits avant ne comptent pas.

Le délai est facultatif. Laissé vide, le bloc attend sans fin. Rempli, il attend au plus ce nombre de millisecondes, puis donne **nul** (None en MicroPython) si aucun bouton n'a été appuyé. Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, affecter à nom la valeur attendre l'appui sur un bouton (délai 10000 ms), si nom = nul alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />

## Les appuis brefs entre deux appels

Un programme ne lit pas toujours les boutons au bon moment : il dessine, attend une mesure ou dort. **a été appuyé ?** retrouve quand même, à la question suivante, un appui bref fait entre-temps. **bouton … appuyé ?** le manquerait, puisqu'il ne dit que si le bouton est enfoncé au moment de la question.

## Compter les tapes

**nombre d'appuis sur le bouton …** compte chaque appui depuis la question précédente, même rapide : plusieurs tapes entre deux questions comptent toutes, là où **a été appuyé ?** n'en voit qu'une.

Ce programme change l'état de la LED verte à chaque appui sur A et écrit le nombre d'appuis :

<Blocs sample="io/compteur-de-tapes" alt="Programme en blocs : au démarrage, effacer l'écran, dessiner le titre Appuyer sur A, actualiser l'écran ; répéter indéfiniment, si bouton A a été appuyé, inverser l'état de la LED verte et écrire le nombre d'appuis sur le bouton A dans la console, attendre 50 millisecondes" />

## Le D-PAD et les callbacks de l'expandeur

Les quatre flèches passent par l'expandeur de la carte, que la bibliothèque surveille elle-même. Les blocs les lisent comme A, B et Menu. Les callbacks, qui appellent une fonction à chaque changement, n'ont pas de bloc : voir [Le D-PAD et les callbacks de l'expandeur](/docs/software/micropython/io/boutons#le-d-pad-et-les-callbacks-de-lexpandeur).
