---
title: Les fichiers de la carte
sidebar_position: 8
description: Lister, ouvrir, modifier, importer et télécharger les fichiers de la carte STeaMi avec le panneau Fichiers de vittascience.steami.cc.
---

# Les fichiers de la carte

MicroPython garde des fichiers dans la mémoire de la carte, dans le dossier `/flash`. Le bouton **Fichiers**, sous la console, les montre. Il faut une carte branchée, avec MicroPython.

## Le panneau Fichiers

![Le panneau Fichiers de la carte : (1) Importer, (2) Nouveau fichier, (3) Nouveau dossier, (4) Renommer, (5) Télécharger, (6) Supprimer ; (7) l'espace utilisé, 4 sur 223 kB ; (8) la liste des fichiers boot.py, main.py et variables_getter.py ; (9) la zone où s'ouvre un fichier](/img/software/blocs/outils-fichiers.webp)

| N°  | Bouton ou zone                              | Ce qu'il fait                                                                                |
| --- | ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| 1   | **Importer un fichier depuis l'ordinateur** | copie un fichier de l'ordinateur sur la carte ; un glisser-déposer sur la liste fait de même |
| 2   | **Créer un nouveau fichier**                | crée un fichier vide                                                                         |
| 3   | **Créer un nouveau dossier**                | crée un dossier                                                                              |
| 4   | **Renommer**                                | renomme le ou les fichiers sélectionnés                                                      |
| 5   | **Télécharger**                             | copie le ou les fichiers sélectionnés sur l'ordinateur                                       |
| 6   | **Supprimer**                               | supprime le ou les fichiers sélectionnés                                                     |
| 7   | **Espace utilisé**                          | la place occupée sur les 223 kB de la carte                                                  |
| 8   | liste des fichiers                          | les fichiers de `/flash`, avec leur taille                                                   |
| 9   | zone d'édition                              | le fichier ouvert d'un double clic                                                           |

Les fichiers les plus courants :

- `main.py` : le programme téléversé, que MicroPython lance à chaque démarrage ;
- `boot.py` : le fichier de démarrage de MicroPython, à laisser tel quel ;
- `variables_getter.py` : le lecteur du [panneau des variables](./console.md#le-panneau-des-variables), copié sur la carte la première fois que ce panneau s'ouvre ;
- des modules copiés avec un programme qui en a besoin, comme celui du Bluetooth.

## Ouvrir et modifier un fichier

Un double clic sur un fichier l'ouvre dans la zone d'édition, avec ses numéros de ligne :

![Le fichier main.py ouvert dans le panneau : le MicroPython du premier programme, avec les boutons Enregistrer le fichier et Exécuter en bas](/img/software/blocs/outils-fichier-ouvert.webp)

- **Enregistrer le fichier** écrit les modifications sur la carte ;
- **Exécuter** lance le fichier ouvert ;
- **Fermer** ferme le panneau.

Modifier `main.py` ici change le programme de la carte sans toucher aux blocs : au prochain téléversement, le programme en blocs le remplace.

## Voir aussi

- [Fichiers et réglages](../../explorer/fichiers/index.md) : les fichiers de la carte et le fichier du disque USB.
- [Comment fonctionne Vittascience](./fonctionnement.md#ce-que-la-carte-garde) : ce que la carte garde.
