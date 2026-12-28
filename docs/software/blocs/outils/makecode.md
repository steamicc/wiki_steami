---
title: Utiliser MakeCode
sidebar_label: MakeCode
sidebar_position: 10
description: Se servir de makecode.steami.cc avec la carte STeaMi et avec les programmes du wiki, passer des blocs au JavaScript, garder un projet.
---

# Utiliser MakeCode

[makecode.steami.cc](https://makecode.steami.cc/) est l'éditeur MakeCode de Microsoft, préparé pour la carte STeaMi. Il s'ouvre dans le navigateur, sans installation ni compte. Pour commencer, suivre le [premier essai avec MakeCode](../demarrer/makecode.md).

## Les programmes du wiki

La plupart des programmes en blocs du wiki existent dans les deux éditeurs. Au-dessus des blocs, choisir **Vittascience** ou **MakeCode** : le choix est retenu d'une page à l'autre. Avec MakeCode :

| Bouton ou onglet          | Ce qu'il fait                                                              |
| ------------------------- | -------------------------------------------------------------------------- |
| **Simuler**               | lance le programme sur une carte dessinée, avec un curseur par capteur     |
| **Essayer sur la carte**  | envoie le programme à la carte, à la place de MicroPython (Chrome ou Edge) |
| **Ouvrir dans MakeCode**  | ouvre une copie du programme dans l'éditeur, pour la modifier              |
| **Blocs**, **JavaScript** | montre le même programme sous ses deux formes                              |

Les explications des pages nomment les blocs de Vittascience. Ceux de MakeCode font la même chose, avec des noms proches : **attendre 1 seconde** devient **pause 1000 ms**, et **écrire dans la console**, **envoyer le texte**. Quand un programme n'existe pas dans MakeCode, la page le dit et montre celui de Vittascience.

## Des blocs au JavaScript

Le bouton **JavaScript**, en haut de l'éditeur, montre le texte du programme. **Blocs** y revient : une modification faite d'un côté se retrouve de l'autre.

![L'éditeur en mode JavaScript : le premier programme en sept lignes, à droite de la carte simulée et des catégories](/img/software/makecode/javascript.webp)

## Garder un projet

MakeCode garde les projets dans le navigateur : ils se retrouvent sous **Mes projets**, sur la page d'accueil. Sur un ordinateur partagé, ou pour changer d'ordinateur, cliquer sur la disquette, en bas : le fichier `.hex` téléchargé contient le programme et ses blocs. **Importer**, sur la page d'accueil, le rouvre.

## Voir aussi

- [Choisir son éditeur de blocs](./index.md#choisir)
- [CODAL et MakeCode](../../reference/codal.md) : ce qui se trouve derrière MakeCode
