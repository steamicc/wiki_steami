---
title: Outils du site
sidebar_position: 12
description: La console, le graphique, le REPL, les fichiers de la carte et les modes blocs, mixte et code de vittascience.steami.cc.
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

Le bouton **Graphique**, à droite de la console, dessine les valeurs envoyées par **tracer le graphe** (voir [Communication](../communication#console-série)). Le bouton **Exporter** enregistre ces valeurs dans un fichier.

## Le REPL

Le bouton **REPL** arrête le programme de la carte et ouvre la console interactive de MicroPython, celle qu'utilisent aussi [mpremote](../../micropython/outils/mpremote) et [Thonny](../../micropython/outils/thonny) : la console affiche la version de MicroPython et l'invite `>>>`.

## Les fichiers de la carte

Le bouton **Fichiers** liste les fichiers de la carte et la place occupée. Il permet d'ouvrir, de modifier, d'importer et de supprimer un fichier. `main.py` est le programme téléversé, exécuté à chaque démarrage.

![Le panneau Fichiers de la carte : boot.py et main.py, l'espace utilisé, et les boutons pour importer, créer, renommer, télécharger et supprimer](/img/software/blocs/ui-fichiers.png)

## Voir aussi

- [Outils en MicroPython](../../micropython/outils/) : mpremote et Thonny, pour programmer en texte.
