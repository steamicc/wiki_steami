---
title: Outils du site
sidebar_position: 12
description: La console, le graphique, les variables, le REPL, les fichiers de la carte et les modes blocs, mixte et code de vittascience.steami.cc.
---

# Outils du site

Le site [vittascience.steami.cc](https://vittascience.steami.cc/steami/) contient l'éditeur de blocs, la console et l'accès aux fichiers de la carte.

## Les modes blocs, mixte et code

Trois boutons, en haut à droite, choisissent l'affichage :

- **blocs** : l'espace de travail seul ;
- **mixte** : les blocs à gauche et, à droite, le MicroPython qu'ils produisent, mis à jour à chaque changement ;
- **code** : le MicroPython seul, modifiable à la main.

![Le mode mixte : les blocs du premier programme à gauche, le même programme en MicroPython à droite](/img/software/blocs/ui-mixte.png)

En mode code, le site essaie de retrouver les blocs correspondant au texte modifié. Un texte écrit à la main n'a pas toujours de blocs équivalents : voir [Des blocs au code](../avance).

## La console

La console, sous l'espace de travail, affiche ce que la carte écrit : les blocs **écrire dans la console**, les messages de MicroPython et les erreurs. La zone **Message à envoyer à la carte via le port série** envoie un texte à la carte.

![La console du site sous l'espace de travail : une température écrite chaque seconde](/img/software/blocs/ui-console.png)

## Le graphique

Le bouton **Graphique**, à droite de la console, dessine les valeurs envoyées par **tracer le graphe** (voir [Communication](../communication#console-série-lpuart1)). Le bouton **Exporter** enregistre ces valeurs dans un fichier.

## Le panneau des variables

Le bouton **Variables**, sous la console, affiche les variables globales du programme qui tourne sur la carte : leur nom, leur valeur, coupée après 17 caractères, et leur type. Le tableau se met à jour environ une fois par seconde. Pour lire les variables, le site relance le programme depuis le début.

![Le panneau des variables : un tableau Nom de la variable, Valeur et Type, avec compteur 8 int, temperature 25.47 float et texte tour 9 str](/img/software/blocs/ui-variables.png)

Un second clic sur **Variables** ferme le panneau, et la mise à jour s'arrête. Ouvert, le panneau le reste d'un téléversement à l'autre : il se vide au téléversement, puis montre les variables du nouveau programme.

## Le REPL

Le bouton **REPL** arrête le programme de la carte et ouvre la console interactive de MicroPython, celle qu'utilisent aussi [mpremote](../../micropython/outils/mpremote) et [Thonny](../../micropython/outils/thonny) : la console affiche la version de MicroPython et l'invite `>>>`.

## Les fichiers de la carte

Le bouton **Fichiers** liste les fichiers de la carte et la place occupée. Il permet d'ouvrir, de modifier, d'importer et de supprimer un fichier. `main.py` est le programme téléversé, exécuté à chaque démarrage.

![Le panneau Fichiers de la carte : boot.py et main.py, l'espace utilisé, et les boutons pour importer, créer, renommer, télécharger et supprimer](/img/software/blocs/ui-fichiers.png)

## Voir aussi

- [Outils en MicroPython](../../micropython/outils/) : mpremote et Thonny, pour programmer en texte.
