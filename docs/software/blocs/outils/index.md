---
title: Utiliser Vittascience
sidebar_position: 6
description: Apprendre à utiliser l'interface de vittascience.steami.cc, élément par élément, avec des captures annotées.
---

# Utiliser Vittascience

Cette page fait le tour de l'interface de [vittascience.steami.cc](https://vittascience.steami.cc/steami/). Chaque partie de l'écran porte un numéro, expliqué dans le tableau. Les pages suivantes détaillent chaque outil, avec des exemples :

1. [L'éditeur de blocs](./editeur.md) : les palettes, la recherche et la construction d'un programme ;
2. [Blocs, mixte et code](./modes.md) : voir et modifier le MicroPython ;
3. [Le simulateur](./simulateur.md) : essayer un programme sans carte ;
4. [Console, graphique et son](./console.md) : lire ce que la carte écrit ;
5. [Les fichiers de la carte](./fichiers.md) : ouvrir, modifier et importer des fichiers ;
6. [Téléverser et installer MicroPython](./televerser.md) : envoyer le programme et préparer la carte ;
7. [Comment fonctionne Vittascience](./fonctionnement.md) : ce qui se passe entre un clic et la carte, des blocs au MicroPython, du câble USB à `main.py`.

## Vue d'ensemble

![L'interface du site, avec 18 pastilles numérotées : en haut les boutons Annuler et Rétablir, Ouvrir et Enregistrer le projet, Téléverser et son menu, plein écran, paramètres, les trois modes et le simulateur ; à gauche la recherche et les palettes ; au centre l'espace de travail avec le premier programme, le sac à dos, les outils de zoom et la corbeille ; en bas la console, ses boutons, la zone de message et les boutons Exporter, Variables, Fichiers et REPL](/img/software/blocs/outils-ensemble.webp)

| N°  | Élément                                                      | À quoi il sert                                                                                                                               |
| --- | ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Annuler**, **Rétablir**                                    | revenir sur la dernière modification des blocs, ou la refaire                                                                                |
| 2   | **Ouvrir un projet**, **Enregistrer le projet**              | rouvrir un projet de l'ordinateur, y enregistrer celui de la page : voir [Ouvrir et enregistrer un projet](#ouvrir-et-enregistrer-un-projet) |
| 3   | **Téléverser**                                               | envoyer le programme à la carte : voir [Téléverser](./televerser.md)                                                                         |
| 4   | menu de **Téléverser**                                       | télécharger le programme ou le firmware, installer MicroPython, déconnecter la carte                                                         |
| 5   | **Plein écran**                                              | agrandir le site à tout l'écran                                                                                                              |
| 6   | **Paramètres généraux**                                      | réglages de l'affichage et de la langue                                                                                                      |
| 7   | **Modes** blocs, mixte et code                               | choisir entre les blocs, le MicroPython, ou les deux : voir [Blocs, mixte et code](./modes.md)                                               |
| 8   | **Démarrer le simulateur**                                   | essayer le programme sans carte : voir [Le simulateur](./simulateur.md)                                                                      |
| 9   | **Rechercher**                                               | trouver un bloc par son nom                                                                                                                  |
| 10  | **Palettes**                                                 | les catégories de blocs (Affichage, Capteurs…)                                                                                               |
| 11  | **Espace de travail**                                        | là où le programme s'assemble                                                                                                                |
| 12  | **Sac à dos**                                                | garder des blocs pour les réutiliser dans un autre programme                                                                                 |
| 13  | **Capture d'écran**, **Recentrer**, **Zoomer**, **Dézoomer** | enregistrer l'image du programme, le ramener au centre, changer sa taille                                                                    |
| 14  | **Corbeille**                                                | supprimer un bloc en l'y glissant, et retrouver les blocs supprimés                                                                          |
| 15  | **Console**                                                  | ce que la carte écrit : voir [Console, graphique et son](./console.md)                                                                       |
| 16  | boutons de la console                                        | console, graphique, son sur l'ordinateur, effacer                                                                                            |
| 17  | **Message à envoyer à la carte**                             | envoyer une ligne de texte à la carte                                                                                                        |
| 18  | **Exporter**, **Variables**, **Fichiers**, **REPL**          | exporter le graphique, voir les variables, ouvrir les fichiers de la carte, ouvrir la console MicroPython                                    |

## Ouvrir et enregistrer un projet

Le site n'enregistre rien de lui-même : **recharger ou fermer la page perd le programme**. Deux boutons, en haut à gauche, le gardent sur l'ordinateur :

- **Enregistrer le projet**, la disquette, demande un nom, puis télécharge un fichier `.py`. Il contient le programme en MicroPython, précédé des blocs dans un commentaire ;
- **Ouvrir un projet**, le dossier, rouvre ce fichier avec ses blocs, après une question, car il remplace le programme affiché. Un fichier Python ordinaire s'ouvre en mode code.

Rien n'est envoyé sur internet. Un programme téléversé reste aussi dans la carte, mais en MicroPython seulement, sans ses blocs.

## Les modes blocs, mixte et code

Trois boutons, en haut à droite, choisissent l'affichage : les blocs seuls, les blocs et le MicroPython côte à côte (mode mixte, ou hybride), ou le MicroPython seul. Voir [Blocs, mixte et code](./modes.md).

## La console

La console, sous l'espace de travail, affiche ce que la carte écrit : les blocs **écrire dans la console**, les messages de MicroPython et les erreurs. Voir [Console, graphique et son](./console.md).

## Le graphique

Le bouton **Graphique**, à droite de la console, dessine en courbes les valeurs envoyées par le bloc **tracer le graphe**. Voir [Le graphique](./console.md#le-graphique).

## Le panneau des variables

Le bouton **Variables**, sous la console, affiche les variables globales du programme qui tourne sur la carte : leur nom, leur valeur, coupée après 17 caractères, et leur type. Le tableau se met à jour environ une fois par seconde. Pour lire les variables, le site relance le programme depuis le début.

![Le panneau des variables : un tableau Nom de la variable, Valeur et Type, avec compteur 8 int, temperature 25.47 float et texte tour 9 str](/img/software/blocs/ui-variables.webp)

Un second clic sur **Variables** ferme le panneau, et la mise à jour s'arrête. Ouvert, le panneau le reste d'un téléversement à l'autre : il se vide au téléversement, puis montre les variables du nouveau programme. Le simulateur a son propre panneau de variables : voir [Le simulateur](./simulateur.md#les-variables).

## Le REPL

Le bouton **REPL** arrête le programme de la carte et ouvre la console interactive de MicroPython, celle qu'utilisent aussi [mpremote](../../micropython/outils/mpremote/index.md) et [Thonny](../../micropython/outils/thonny/index.md) : la console affiche la version de MicroPython et l'invite `>>>`. Une ligne de MicroPython tapée dans la zone de message s'y exécute aussitôt, par exemple `print(1 + 1)`.

## Les fichiers de la carte

Le bouton **Fichiers** liste les fichiers de la carte et la place occupée. Voir [Les fichiers de la carte](./fichiers.md).

## Voir aussi

- [Outils en MicroPython](../../micropython/outils/index.md) : mpremote et Thonny, pour programmer en texte.
