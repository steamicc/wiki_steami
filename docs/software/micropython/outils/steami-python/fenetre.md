---
title: La fenêtre de STeaMi Python
sidebar_label: La fenêtre
sidebar_position: 10
description: Les boutons, les panneaux et les onglets de l'éditeur STeaMi Python, repérés sur une capture, et comment donner plus de place au code ou à la console.
---

<!-- cspell:ignore Échap -->

# La fenêtre de STeaMi Python

La barre du haut agit sur le projet et sur la carte. Dessous, de gauche à droite : les fichiers, le code avec la console, et le simulateur.

![L'éditeur STeaMi Python pendant l'exécution d'un programme, avec 17 pastilles numérotées : dans la barre du haut, le nom du projet, quatre icônes pour les projets, le choix Simulateur ou Carte, les boutons Essayer, Arrêter et Envoyer, l'état de la carte, l'aide, les boutons des panneaux et l'icône Présentation ; à gauche les onglets Fichiers, Exemples et Référence, et la section Sur la carte ; au centre les onglets des fichiers et le code ; en bas les onglets Console, Courbes et Analyseur logique, le bouton Agrandir et la ligne de commande ; à droite le simulateur, dont l'écran affiche la température](/img/software/steami-python/interface.webp)

Passer la souris sur une icône affiche son nom.

## La barre du haut

| N°  | Élément                                                        | À quoi il sert                                                                                                                                     |
| --- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Nom du projet**                                              | cliquer dessus pour renommer le projet ; la coche indique que le projet est enregistré dans le navigateur                                          |
| 2   | **Nouveau**, **Ouvrir**, **Enregistrer**, **Partager le lien** | gérer les projets, dans cet ordre de gauche à droite : voir [Projets et fichiers](./projets.md)                                                    |
| 3   | **Simulateur / Carte**                                         | choisir où **Essayer** lance le programme : voir [Simulateur ou carte](./simulateur/vers-la-carte.md#simulateur-ou-carte)                          |
| 4   | **Essayer**, puis **Arrêter** (le carré)                       | lancer le programme, l'arrêter                                                                                                                     |
| 5   | **Envoyer**                                                    | enregistrer le programme sur la carte : voir [Essayer et envoyer](./carte.md)                                                                      |
| 6   | **État de la carte**                                           | carte non connectée, carte connectée, programme en cours… ; cliquer dessus pour [connecter ou déconnecter la carte](./carte.md#connecter-la-carte) |
| 7   | **Aide**                                                       | ce que fait **Essayer**, et la version de l'éditeur                                                                                                |
| 8   | **Panneaux**                                                   | afficher ou masquer les panneaux de gauche, du bas et de droite                                                                                    |
| 9   | **Présentation**                                               | agrandir l'éditeur pour le projeter en classe (icône d'écran de projection) : voir [Projeter en classe](./presentation.md)                         |

## À gauche : les fichiers et l'aide

| N°  | Élément                                   | À quoi il sert                                                                                                               |
| --- | ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| 10  | **Fichiers**, **Exemples**, **Référence** | les fichiers du projet, les [exemples](./exemples.md) à essayer, ou les [fonctions de la carte](./aide.md#longlet-référence) |
| 11  | **Sur la carte · /flash**                 | les [fichiers enregistrés sur la carte](./carte.md#les-fichiers-de-la-carte)                                                 |

## Au centre : le code et la console

| N°  | Élément                                         | À quoi il sert                                                                                                                       |
| --- | ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| 12  | **Onglets des fichiers**                        | passer d'un fichier du projet à l'autre                                                                                              |
| 13  | **Code**                                        | le fichier ouvert, en couleurs                                                                                                       |
| 14  | **Console**, **Courbes**, **Analyseur logique** | lire la [sortie du programme](./console.md), [la tracer](./courbes.md), [observer les échanges et les broches](./analyseur/index.md) |
| 15  | **Agrandir le panneau du bas**                  | donner toute la place à la console, aux courbes ou à l'analyseur                                                                     |
| 16  | **Ligne de commande**                           | taper une [commande Python](./console.md#taper-une-commande) pour la carte                                                           |

## À droite : le simulateur

| N°  | Élément        | À quoi il sert                                                                         |
| --- | -------------- | -------------------------------------------------------------------------------------- |
| 17  | **Simulateur** | la [carte simulée](./simulateur/index.md), ses boutons et les réglages de ses capteurs |

Les messages de l'éditeur (programme terminé, fichier envoyé, carte à mettre à jour) s'affichent sous le code ou sous la barre du haut.

## Adapter l'affichage

Les panneaux se redimensionnent en glissant leur bord, et se masquent avec les boutons en haut à droite ou au clavier :

| Panneau                                | Windows et Linux | macOS |
| -------------------------------------- | ---------------- | ----- |
| gauche (fichiers, exemples, référence) | Ctrl+B           | Cmd+B |
| bas (console, courbes, analyseur)      | Ctrl+J           | Cmd+J |

**Agrandir le panneau du bas** cache le reste le temps de lire une longue sortie ou une capture. Un second clic, ou Échap, rétablit la disposition.

Le simulateur, à droite, se masque avec son bouton seulement. Dans une fenêtre étroite, il devient le premier onglet du bas.

Dans une fenêtre plus étroite encore, le panneau de gauche se masque de lui-même pour laisser la place au code. Son bouton l'ouvre alors par-dessus le code.

## Voir aussi

- [Projeter en classe](./presentation.md) : agrandir tout l'éditeur
- [Premiers pas](./premiers-pas.md) : se servir de la fenêtre sur un premier programme
