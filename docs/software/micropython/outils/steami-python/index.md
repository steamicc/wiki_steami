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
4. [Console et erreurs](./console.md) : lire la sortie, taper des commandes, comprendre une erreur ;
5. [Les courbes](./courbes.md) : tracer les nombres qu'affiche un programme ;
6. [L'analyseur logique](./analyseur.md) : observer l'état des broches au fil du temps.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Ce qu'il faut

- Un ordinateur avec **Chrome** ou **Edge**. Avec un autre navigateur, l'édition, l'enregistrement et le partage marchent, mais la page ne peut pas parler à la carte (voir [Sans Chrome ni Edge](#sans-chrome-ni-edge)).
- Une carte STeaMi et un câble USB qui transporte les données.
- Sous Linux, une règle `udev` à installer une fois : voir [Linux : accès à la carte](../../../preparer/linux-udev.md).

Pour écrire un programme, la carte n'est pas nécessaire : il suffit de la brancher au moment de l'essayer.

## Vue d'ensemble

![L'éditeur STeaMi Python pendant l'exécution d'un programme, avec 12 pastilles numérotées : en haut le nom du projet, les actions du projet, l'état de la carte et les boutons des panneaux ; à gauche les onglets Fichiers et Exemples, et la section Sur la carte ; au centre les onglets des fichiers, les boutons Essayer, Arrêter et Envoyer sur la carte, puis le code ; en bas les onglets Console, Courbes et Analyseur logique, et la ligne de commande ; à droite le panneau Carte STeaMi](/img/software/steami-python/interface.png)

| N°  | Élément                                                        | À quoi il sert                                                                                                 |
| --- | -------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1   | **Nom du projet**                                              | cliquer dessus pour renommer le projet                                                                         |
| 2   | **Nouveau**, **Ouvrir**, **Enregistrer**, **Partager le lien** | gérer les projets : voir [Projets et fichiers](./projets.md)                                                   |
| 3   | **État de la carte**                                           | carte non connectée, carte connectée, programme en cours…                                                      |
| 4   | **Panneaux**                                                   | afficher ou masquer les panneaux de gauche, du bas et de droite                                                |
| 5   | **Fichiers**, **Exemples**                                     | les fichiers du projet, ou les [exemples](./exemples.md) à essayer                                             |
| 6   | **Sur la carte · /flash**                                      | les [fichiers enregistrés sur la carte](./carte.md#les-fichiers-de-la-carte)                                   |
| 7   | **Onglets des fichiers**                                       | passer d'un fichier du projet à l'autre                                                                        |
| 8   | **Essayer**, **Arrêter**, **Envoyer sur la carte**             | lancer le programme, l'arrêter, l'enregistrer sur la carte : voir [Essayer et envoyer](./carte.md)             |
| 9   | **Code**                                                       | le fichier ouvert, en couleurs                                                                                 |
| 10  | **Console**, **Courbes**, **Analyseur logique**                | lire la [sortie du programme](./console.md), [la tracer](./courbes.md), [observer les broches](./analyseur.md) |
| 11  | **Ligne de commande**                                          | taper une [commande Python](./console.md#taper-une-commande) pour la carte                                     |
| 12  | **Carte STeaMi**                                               | connecter ou déconnecter la carte                                                                              |

Les messages de l'éditeur (programme terminé, fichier envoyé, carte à mettre à jour) s'affichent sous le code ou sous la barre du haut.

## Adapter l'affichage

Les panneaux se redimensionnent en glissant leur bord, et se masquent avec les boutons en haut à droite (4) ou au clavier :

| Panneau                           | Windows et Linux | macOS        |
| --------------------------------- | ---------------- | ------------ |
| gauche (fichiers et exemples)     | Ctrl+B           | Cmd+B        |
| bas (console, courbes, analyseur) | Ctrl+J           | Cmd+J        |
| droite (carte)                    | Ctrl+Alt+B       | Cmd+Option+B |

Dans une fenêtre étroite, les panneaux de côté se masquent d'eux-mêmes pour laisser la place au code. Leurs boutons les ouvrent alors par-dessus le code.

## Écrire le code

L'éditeur colore le Python, garde le décalage d'une ligne à la suivante et numérote les lignes. Tab décale une ligne de quatre espaces, Maj+Tab la ramène. Ctrl+Z annule la dernière modification ; chaque fichier a son propre historique.

Tab sert au code : pour sortir de la zone de code au clavier, appuyer sur Échap, puis sur Tab.

## Sans Chrome ni Edge

L'éditeur parle à la carte par WebUSB, que seuls Chrome, Edge et les navigateurs de la même famille connaissent. Dans un autre navigateur, le panneau de droite le signale, et les boutons de la carte sont grisés. Il reste possible :

- d'écrire un programme, de l'enregistrer dans un fichier et de le partager ;
- de télécharger le firmware MicroPython avec **Télécharger le firmware**, pour l'installer en le copiant sur le lecteur **STEAMI** (voir [Installation du firmware](../../installation.md)) ;
- de lancer le fichier enregistré avec [Thonny](../thonny.md) ou [mpremote](../mpremote.md).

## Voir aussi

- [Premier essai pas à pas](../../premier-essai.md) : lancer un programme depuis une page du wiki.
- [Préparer une série de cartes](../../../preparer/preparer-cartes.md) : mettre à niveau les cartes d'une classe avec cet éditeur.
- [Éditeurs et outils](../index.md) : les autres outils.
