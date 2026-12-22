---
title: Boutons et D-PAD
sidebar_position: 2
description: Lire les sept boutons de la carte STeaMi avec les blocs, y compris le nombre d'appuis et l'attente d'un appui.
---

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc} />

## Lire les sept boutons

Les blocs de boutons ont un menu qui choisit le bouton : A, B, Menu, et les quatre flèches Haut, Bas, Gauche et Droite.

## Les méthodes

| Bloc                                                                        | Ce qu'il donne                                                                         |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| **le bouton … est appuyé**                                                  | vrai tant que le bouton est enfoncé                                                    |
| **le bouton … a été appuyé** (même bloc, autre choix)                       | vrai si le bouton a été appuyé depuis la dernière question, même brièvement            |
| **le bouton … a été relâché** (même bloc, autre choix)                      | vrai si le bouton a été relâché depuis la dernière question                            |
| **nombre d'appuis sur le bouton …**                                         | le nombre d'appuis depuis la dernière question                                         |
| **attendre l'appui sur un bouton**                                          | arrête le programme jusqu'à un appui                                                   |
| **attendre un appui pendant … ms et renvoyer le bouton**                    | attend un appui au plus ce temps, et donne le nom du bouton                            |
| **si le bouton … appuyé alors**                                             | exécute les blocs qu'il contient quand le bouton est appuyé (ou, autre choix, relâché) |
| **le bouton nommé … est appuyé**, **nombre d'appuis sur le bouton nommé …** | les mêmes, pour un bouton dont le nom vient d'une variable ou d'un calcul              |

## Attendre un appui

**attendre un appui pendant … ms et renvoyer le bouton** arrête le programme jusqu'au prochain appui sur l'un des sept boutons, et donne le nom de ce bouton : A, B, MENU, UP, DOWN, LEFT ou RIGHT. Les appuis faits avant ne comptent pas.

Il attend au plus le nombre de millisecondes indiqué, puis donne **nul** (None en MicroPython) si aucun bouton n'a été appuyé. Le bloc **attendre l'appui sur un bouton**, lui, attend sans fin et ne donne rien. Ce programme écrit le nom de chaque bouton appuyé, et s'arrête sur MENU ou après 10 secondes sans appui :

<Blocs sample="io/attendre-un-appui" alt="Programme en blocs : au démarrage, écrire Appuyer sur un bouton (MENU pour finir) dans la console ; répéter indéfiniment, affecter à nom la valeur attendre un appui pendant 10000 ms et renvoyer le bouton, si nom = nul alors écrire Aucun appui depuis 10 s : fin et quitter la boucle, écrire Bouton suivi du nom dans la console, si nom = MENU alors quitter la boucle" />

## Les appuis brefs entre deux appels

Un programme ne lit pas toujours les boutons au bon moment : il dessine, attend une mesure ou dort. Le choix **a été appuyé** retrouve quand même, à la question suivante, un appui bref fait entre-temps. Le choix **est appuyé** le manquerait, puisqu'il ne dit que si le bouton est enfoncé au moment de la question.

## Compter les tapes

**nombre d'appuis sur le bouton …** compte chaque appui depuis la question précédente, même rapide : plusieurs tapes entre deux questions comptent toutes, là où **a été appuyé** n'en voit qu'une.

Ce programme change l'état de la LED verte à chaque appui sur A et écrit le nombre d'appuis :

<Blocs sample="io/compteur-de-tapes" alt="Programme en blocs : au démarrage, effacer l'écran, afficher le titre Appuyer sur A, actualiser l'écran ; répéter indéfiniment, si le bouton A a été appuyé, inverser la LED verte et écrire le nombre d'appuis sur le bouton A dans la console, attendre 50 millisecondes" />

## Le D-PAD et les callbacks de l'expandeur

Les quatre flèches passent par l'expandeur de la carte, que la bibliothèque surveille elle-même. Les blocs les lisent comme A, B et Menu. Les callbacks, qui appellent une fonction à chaque changement, n'ont pas de bloc : voir [Le D-PAD et les callbacks de l'expandeur](/docs/software/micropython/explorer/led-boutons/boutons#le-d-pad-et-les-callbacks-de-lexpandeur).
