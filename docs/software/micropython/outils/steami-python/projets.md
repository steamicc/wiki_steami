---
title: Projets et fichiers
sidebar_position: 1
description: Créer, enregistrer, rouvrir et partager un projet MicroPython dans l'éditeur en ligne STeaMi Python.
---

import TOCInline from '@theme/TOCInline';

# Projets et fichiers

Un **projet** réunit les fichiers d'un programme. Il contient toujours `main.py`, le programme principal, et peut en contenir d'autres : des modules Python, ou des données.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Où est enregistré le projet

L'éditeur enregistre le projet tout seul, à chaque modification, **dans le navigateur de cet ordinateur**. Rien n'est envoyé sur internet. La conséquence est importante en classe : le projet n'existe pas sur un autre ordinateur, ni dans un autre navigateur, et il disparaît si les données de navigation sont effacées, ce que font souvent les ordinateurs partagés.

:::warning[En fin de séance]

Enregistrer le projet dans un fichier avec **Enregistrer**, ou le garder sous forme de lien avec **Partager le lien**.

:::

## Les fichiers du projet

![Le panneau Fichiers : le projet contient main.py, capteurs.py et reglages.json ; capteurs.py est ouvert dans le code, et son menu « … » propose Renommer et Supprimer](/img/software/steami-python/fichiers.png)

Dans l'onglet **Fichiers** :

- l'icône **+**, en face de **Projet**, ajoute un fichier, qui s'ouvre aussitôt ;
- un clic sur un nom, ou sur son onglet au-dessus du code, ouvre le fichier ;
- le bouton **…**, à droite d'un nom, permet de **Renommer** ou de **Supprimer** le fichier. `main.py` n'en a pas : il ne peut être ni renommé ni supprimé.

Un module du projet s'utilise avec `import`, sans l'extension. Ici, `main.py` contient `from capteurs import temperature`, qui prend la fonction `temperature()` dans `capteurs.py`.

Un nom de fichier s'écrit avec des lettres sans accent, des chiffres et le tiret bas, sans espace ni chiffre au début. Il finit par `.py` pour du code, ou par `.txt`, `.json` ou `.csv` pour des données. Deux noms sont réservés : `boot.py`, que la carte exécute à chaque démarrage, et `projet.json`, que l'éditeur utilise dans ses archives.

Éviter de donner à un fichier le nom d'un module de la carte, comme `steami.py` ou `time.py` : il prendrait sa place, et `import` ne trouverait plus le bon.

## Enregistrer dans un fichier

**Enregistrer** télécharge le projet sur l'ordinateur :

- un fichier `.py`, quand le projet ne contient que `main.py` ;
- une archive `.zip` avec tous les fichiers, sinon.

Le fichier porte le nom du projet : mieux vaut en donner un clair avant, d'un clic sur **Sans titre** en haut de la page.

## Rouvrir un projet

**Ouvrir** montre les projets gardés par ce navigateur, du plus récent au plus ancien :

![La fenêtre Ouvrir un projet : la liste des projets du navigateur (Station météo, affiché, Code Morse et Boussole), chacun avec un bouton Supprimer, puis le bouton Ouvrir un fichier et son aide](/img/software/steami-python/ouvrir.png)

**Ouvrir un fichier…** lit un fichier de l'ordinateur :

| Fichier                 | Résultat                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `.py`                   | un nouveau projet, dont ce fichier est le programme principal                      |
| `.zip`                  | un nouveau projet, avec les fichiers `.py`, `.txt`, `.json` et `.csv` de l'archive |
| `.txt`, `.json`, `.csv` | un fichier de données ajouté au projet affiché                                     |

**Nouveau** crée un projet avec un court programme de départ. Ouvrir ou créer un projet ne remplace jamais le précédent : il reste dans la liste.

## Partager par lien

**Partager le lien** copie dans le presse-papiers un lien qui contient tout le projet. Il se colle dans un message, un document ou l'espace numérique de travail. La personne qui l'ouvre reçoit **sa propre copie**, dont le nom finit par « (partagé) » : ses modifications ne changent pas l'original, et les modifications faites ensuite dans l'original ne lui parviennent pas. Pour les transmettre, partager un nouveau lien.

Le projet est écrit dans le lien lui-même et n'est déposé sur aucun serveur. Deux conséquences :

- toute personne qui a le lien peut lire le projet : ne pas y laisser un mot de passe ou un nom d'élève ;
- un projet long ne tient pas dans un lien. L'éditeur le signale : utiliser alors **Enregistrer** et transmettre le fichier.

## Le même projet dans deux onglets

Un projet ne se modifie que dans un onglet à la fois. Dans le second, il s'ouvre en **lecture seule** : fermer le premier onglet permet de le modifier aussitôt dans l'autre.

## Limites

Un projet contient au plus 50 fichiers et 1 Mo en tout. La place sur la carte est plus petite : voir [Fichiers de la carte](../../stockage/fichiers.md).

## Voir aussi

- [Essayer et envoyer sur la carte](./carte.md) : lancer le projet.
- [Les exemples](./exemples.md) : partir d'un programme existant.
