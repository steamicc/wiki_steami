---
title: Utiliser STeaMi Python
sidebar_label: STeaMi Python
sidebar_position: 1
description: Apprendre à utiliser python.steami.cc, l'éditeur MicroPython en ligne de la carte STeaMi, élément par élément, avec des captures annotées.
---

<!-- cspell:ignore Échap -->

import TOCInline from '@theme/TOCInline';

# Utiliser STeaMi Python

[python.steami.cc](https://python.steami.cc) est l'éditeur MicroPython en ligne de la carte STeaMi. Il s'ouvre dans le navigateur, sans installation ni compte : écrire un programme, l'essayer sur la carte, lire ce qu'il affiche, le garder ou le partager se font dans la même page.

Cette page fait le tour de l'écran. Les suivantes détaillent chaque partie :

1. [Projets et fichiers](./projets.md) : créer, enregistrer, rouvrir et partager un projet ;
2. [Essayer et envoyer sur la carte](./carte.md) : connecter la carte, lancer un programme, l'enregistrer sur la carte ;
3. [Les exemples](./exemples.md) : chercher un programme prêt à lancer et partir de lui ;
4. [Aide et référence](./aide.md) : écrire avec les noms proposés par l'éditeur, trouver une fonction et l'insérer ;
5. [Console et erreurs](./console.md) : lire la sortie, taper des commandes, comprendre une erreur ;
6. [Les courbes](./courbes.md) : tracer les nombres qu'affiche un programme ;
7. [L'analyseur logique](./analyseur.md) : observer l'état des broches au fil du temps.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, l'édition, l'enregistrement et le partage marchent, mais la page ne peut pas parler à la carte (voir [Sans Chrome ni Edge](#sans-chrome-ni-edge)).
- Une carte STeaMi et un câble USB qui transporte les données.
- Sous Linux, une règle `udev` à installer une fois : voir [Linux : accès à la carte](../../../preparer/linux-udev.md).

Pour écrire un programme, la carte n'est pas nécessaire : il suffit de la brancher au moment de l'essayer.

## Vue d'ensemble

![L'éditeur STeaMi Python pendant l'exécution d'un programme, avec 13 pastilles numérotées : dans la barre du haut, le nom du projet, quatre icônes pour les projets, les boutons Essayer, Arrêter et Envoyer, l'état de la carte, l'aide et les boutons des panneaux ; à gauche les onglets Fichiers, Exemples et Référence, et la section Sur la carte ; au centre les onglets des fichiers et le code ; en bas les onglets Console, Courbes et Analyseur logique, le bouton Agrandir et la ligne de commande](/img/software/steami-python/interface.png)

Passer la souris sur une icône affiche son nom.

| N°  | Élément                                                        | À quoi il sert                                                                                                                                     |
| --- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **Nom du projet**                                              | cliquer dessus pour renommer le projet ; la coche indique que le projet est enregistré dans le navigateur                                          |
| 2   | **Nouveau**, **Ouvrir**, **Enregistrer**, **Partager le lien** | gérer les projets, dans cet ordre de gauche à droite : voir [Projets et fichiers](./projets.md)                                                    |
| 3   | **Essayer**, **Arrêter** (le carré), **Envoyer**               | lancer le programme, l'arrêter, l'enregistrer sur la carte : voir [Essayer et envoyer](./carte.md)                                                 |
| 4   | **État de la carte**                                           | carte non connectée, carte connectée, programme en cours… ; cliquer dessus pour [connecter ou déconnecter la carte](./carte.md#connecter-la-carte) |
| 5   | **Aide**                                                       | ce que fait **Essayer**, et la version de l'éditeur                                                                                                |
| 6   | **Panneaux**                                                   | afficher ou masquer les panneaux de gauche et du bas                                                                                               |
| 7   | **Fichiers**, **Exemples**, **Référence**                      | les fichiers du projet, les [exemples](./exemples.md) à essayer, ou les [fonctions de la carte](./aide.md#longlet-référence)                       |
| 8   | **Sur la carte · /flash**                                      | les [fichiers enregistrés sur la carte](./carte.md#les-fichiers-de-la-carte)                                                                       |
| 9   | **Onglets des fichiers**                                       | passer d'un fichier du projet à l'autre                                                                                                            |
| 10  | **Code**                                                       | le fichier ouvert, en couleurs                                                                                                                     |
| 11  | **Console**, **Courbes**, **Analyseur logique**                | lire la [sortie du programme](./console.md), [la tracer](./courbes.md), [observer les broches](./analyseur.md)                                     |
| 12  | **Agrandir le panneau du bas**                                 | donner toute la place à la console, aux courbes ou à l'analyseur                                                                                   |
| 13  | **Ligne de commande**                                          | taper une [commande Python](./console.md#taper-une-commande) pour la carte                                                                         |

Les messages de l'éditeur (programme terminé, fichier envoyé, carte à mettre à jour) s'affichent sous le code ou sous la barre du haut.

## Adapter l'affichage

Les panneaux se redimensionnent en glissant leur bord, et se masquent avec les boutons en haut à droite (6) ou au clavier :

| Panneau                                | Windows et Linux | macOS |
| -------------------------------------- | ---------------- | ----- |
| gauche (fichiers, exemples, référence) | Ctrl+B           | Cmd+B |
| bas (console, courbes, analyseur)      | Ctrl+J           | Cmd+J |

**Agrandir le panneau du bas** (12) cache le reste le temps de lire une longue sortie ou une capture. Un second clic, ou Échap, rétablit la disposition.

Dans une fenêtre étroite, le panneau de gauche se masque de lui-même pour laisser la place au code. Son bouton l'ouvre alors par-dessus le code.

## Écrire le code

L'éditeur colore le Python, garde le décalage d'une ligne à la suivante et numérote les lignes. Tab décale une ligne de quatre espaces, Maj+Tab la ramène. Ctrl+Z annule la dernière modification ; chaque fichier a son propre historique.

Pendant la frappe, l'éditeur [propose les noms](./aide.md) des fonctions et les explique.

Tab sert au code, et à accepter le nom proposé : pour sortir de la zone de code au clavier, appuyer sur Échap, puis sur Tab.

## Sans Chrome ni Edge

L'éditeur parle à la carte par WebUSB, que seuls Chrome, Edge et les navigateurs de la même famille connaissent. Dans un autre navigateur, l'état de la carte, en haut à droite, le signale, et les boutons de la carte sont grisés. Il reste possible :

- d'écrire un programme, de l'enregistrer dans un fichier et de le partager ;
- de télécharger le firmware MicroPython avec **Télécharger le firmware**, pour l'installer en le copiant sur le lecteur **STEAMI** (voir [Installation du firmware](../../installation.md)) ;
- de lancer le fichier enregistré avec [Thonny](../thonny.md) ou [mpremote](../mpremote.md).

## Voir aussi

- [Premier essai pas à pas](../../premier-essai.md) : lancer un programme depuis une page du wiki.
- [Préparer une série de cartes](../../../preparer/preparer-cartes.md) : mettre à niveau les cartes d'une classe avec cet éditeur.
- [Éditeurs et outils](../index.md) : les autres outils.
