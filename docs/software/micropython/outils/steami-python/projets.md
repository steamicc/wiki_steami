---
title: Projets et fichiers
sidebar_position: 2
description: Créer, enregistrer, rouvrir et partager un projet MicroPython dans l'éditeur en ligne STeaMi Python.
---

import TOCInline from '@theme/TOCInline';

# Projets et fichiers

Un **projet** réunit les fichiers d'un programme. Il contient toujours `main.py`, le programme principal, et peut en contenir d'autres : des modules Python, ou des données.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Où est enregistré le projet

L'éditeur enregistre le projet tout seul, à chaque modification, **dans le navigateur de cet ordinateur**. Rien n'est envoyé sur internet, sauf en créant un [lien de partage](#partager-par-lien). La conséquence est importante en classe : le projet n'existe pas sur un autre ordinateur, ni dans un autre navigateur, et il disparaît si les données de navigation sont effacées, ce que font souvent les ordinateurs partagés.

:::warning[En fin de séance]

Enregistrer le projet dans un fichier avec **Enregistrer**, ou créer un lien avec **Partager le lien** et le noter ailleurs que sur cet ordinateur.

:::

## Les fichiers du projet

![Le panneau Fichiers : le projet contient main.py, capteurs.py et reglages.json ; capteurs.py est ouvert dans le code, et son menu « … » propose Renommer et Supprimer](/img/software/steami-python/fichiers.webp)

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

![La fenêtre Ouvrir un projet : la liste des projets du navigateur (Station météo, affiché, Code Morse et Boussole), chacun avec un bouton Supprimer, puis le bouton Ouvrir un fichier et son aide](/img/software/steami-python/ouvrir.webp)

**Ouvrir un fichier…** lit un fichier de l'ordinateur :

| Fichier                 | Résultat                                                                           |
| ----------------------- | ---------------------------------------------------------------------------------- |
| `.py`                   | un nouveau projet, dont ce fichier est le programme principal                      |
| `.zip`                  | un nouveau projet, avec les fichiers `.py`, `.txt`, `.json` et `.csv` de l'archive |
| `.txt`, `.json`, `.csv` | un fichier de données ajouté au projet affiché                                     |

**Nouveau** crée un projet avec un court programme de départ. Ouvrir ou créer un projet ne remplace jamais le précédent : il reste dans la liste. Un projet ouvert sous un nom déjà pris dans le navigateur, depuis un fichier, un exemple, une archive ou un lien, est numéroté : « Station météo (2) », puis « Station météo (3) ».

## Partager par lien

1. Cliquer sur **Partager le lien**, puis sur **Créer le lien**. Rien n'est envoyé avant ce second clic.
2. Cliquer sur **Copier**.
3. Coller le lien dans un message, un document ou l'espace numérique de travail. Il est assez court pour être recopié à la main, en respectant les majuscules et les minuscules.

![La fenêtre Partager « Station météo » après la création du lien : le champ Lien de la copie et le bouton Copier, le rappel que la copie est figée, le lien Partage et données, puis les boutons Supprimer cette copie et Fermer](/img/software/steami-python/partager.webp)

Le lien ouvre une **copie du projet, figée** au moment où il est créé. La personne qui l'ouvre reçoit son propre projet, dont le nom finit par « (partagé) » : ses modifications ne changent pas l'original, et les modifications faites ensuite dans l'original ne lui parviennent pas. Pour les transmettre, créer un nouveau lien.

### Ce qui est envoyé

Le projet est chiffré dans le navigateur, puis envoyé au service de partage de STeaMi. Le service ne peut pas le lire : la clé est dans le lien, et n'est jamais envoyée. En revanche, **toute personne qui a le lien peut lire le projet** et transmettre le lien : ne pas y laisser un mot de passe ou un nom d'élève.

La copie est gardée au moins un an après sa création ou sa dernière ouverture. La page [Partage et données](https://python.steami.cc/partage-et-donnees.html) de l'éditeur détaille ce que le service reçoit, où les copies sont rangées et qui contacter.

### Retrouver ou supprimer une copie

**Partager le lien** montre aussi les copies déjà créées pour le projet, avec leur date. **Copier le lien** redonne le lien d'une copie ; **Supprimer** l'efface du service, et son lien ne s'ouvre plus.

![La fenêtre Partager « Station météo » d'un projet déjà partagé : les explications sur la copie, puis la liste Copies déjà créées pour ce projet, avec une copie datée et ses boutons Copier le lien et Supprimer, et le bouton Créer le lien](/img/software/steami-python/partager-copies.webp)

Cette liste est gardée **dans le navigateur qui a créé les liens**. Deux conséquences :

- depuis un autre ordinateur, ou après l'effacement des données de navigation, la liste est vide : un lien perdu ne peut pas être retrouvé ;
- sur un ordinateur partagé, la personne suivante peut recopier un lien ou supprimer une copie.

Supprimer le projet, dans la fenêtre **Ouvrir**, ne supprime pas ses copies : cocher pour cela **Supprimer aussi les copies en ligne**. Sans cette case, les liens déjà donnés continuent de marcher.

### Quand le lien ne peut pas être créé

Si le service ne répond pas, par exemple parce que le réseau de l'établissement le bloque, le projet reste intact. L'éditeur propose de réessayer ou, si le projet est assez court, de **Copier le lien long** : ce lien contient tout le projet et n'envoie rien au service, mais il ne peut pas être supprimé et certaines messageries le coupent. Sinon, utiliser **Enregistrer** et transmettre le fichier.

## Le même projet dans deux onglets

Un projet ne se modifie que dans un onglet à la fois. Dans le second, il s'ouvre en **lecture seule** : fermer le premier onglet permet de le modifier aussitôt dans l'autre.

## Limites

Un projet contient au plus 50 fichiers et 1 Mo en tout. La place sur la carte est plus petite : voir [Fichiers de la carte](../../explorer/fichiers/flash.md).

## Voir aussi

- [Essayer et envoyer sur la carte](./carte.md) : lancer le projet.
- [Les exemples](./exemples.md) : partir d'un programme existant.
