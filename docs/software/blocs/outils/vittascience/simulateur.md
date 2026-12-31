---
title: Le simulateur
sidebar_position: 4
description: Essayer un programme en blocs sans carte avec le simulateur de vittascience.steami.cc, pas à pas et avec ses variables.
---

import TOCInline from '@theme/TOCInline';

# Le simulateur

Le simulateur exécute le programme dans le navigateur, sur une carte dessinée à l'écran : de quoi essayer un programme sans carte, ou avant de le téléverser. Il fonctionne dans tous les navigateurs, puisqu'il ne passe pas par le câble USB.

<TOCInline toc={toc} />

## Lancer le simulateur

Le bouton **Démarrer le simulateur**, en haut à droite (le triangle), ouvre le panneau du simulateur et lance le programme. Avec le [premier programme](../../demarrer/premier-essai.md), l'écran simulé affiche « Bonjour » et la température :

![Le simulateur : (1) la carte dessinée, dont l'écran affiche Bonjour et 20.0 °C ; (2) le choix de la révision, V1c ; (3) Lecture, (4) Pause, (5) Recharger, (6) Débogage, (7) Variables, (8) Plein écran ; (9) le module Température avec son curseur ; (10) réduire le panneau, (11) mode câblage, (12) décrire l'état de la carte](/img/software/blocs/outils-simulateur.webp)

| N°   | Élément                         | Ce qu'il fait                                                                                                                            |
| ---- | ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | la carte simulée                | montre ce que le programme affiche sur l'écran                                                                                           |
| 2    | **Révision de la carte STeaMi** | choisit la révision de la carte simulée                                                                                                  |
| 3, 4 | **Lecture**, **Pause**          | lance ou met en pause le programme                                                                                                       |
| 5    | **Recharger**                   | relance le programme depuis le début                                                                                                     |
| 6    | **Débogage**                    | exécute le programme pas à pas (voir plus bas)                                                                                           |
| 7    | **Variables**                   | montre les variables du programme (voir plus bas)                                                                                        |
| 8    | **Plein écran**                 | agrandit le simulateur                                                                                                                   |
| 9    | modules des capteurs            | un module par capteur utilisé : son curseur règle la valeur mesurée                                                                      |
| 10   | **Réduire**                     | replie le panneau du simulateur                                                                                                          |
| 11   | **Passer en mode câblage**      | montre la carte avec ses connecteurs                                                                                                     |
| 12   | **Décrire l'état de la carte**  | décrit en toutes lettres ce qui a changé sur les sorties de la carte ; avant le lancement, il indique qu'aucune sortie n'a encore changé |

Le simulateur ne reproduit pas forcément tous les composants de la carte : un programme qui marche dans le simulateur doit encore être essayé sur la carte.

## Faire varier un capteur

Le module de chaque capteur a un curseur : le déplacer change la valeur que lit le programme. Avec un programme qui envoie la température au graphique (voir [Console, graphique et son](./console.md#le-graphique)), monter puis descendre le curseur dessine la courbe :

![Le graphique du simulateur : la température passe de 20 à 33, 47, puis 64 °C, redescend à 47, 26 puis 5 °C, en paliers de trois secondes ; (1) le bouton Graphique, (2) le bouton Exporter](/img/software/blocs/outils-graphique.webp)

## Pas à pas

Le bouton **Débogage** ralentit le programme : le simulateur s'arrête après chaque bloc, et le bloc en cours est mis en évidence dans l'espace de travail (3 sur l'image).

![Le mode débogage : (1) la durée de la pause entre deux blocs, 1 s, avec ses boutons moins et plus ; (2) le bouton NEXT, pour passer à l'étape suivante ; (3) le bloc en cours, actualiser l'écran, mis en évidence](/img/software/blocs/outils-simulateur-debogage.webp)

- **Durée de la pause** (1) règle le temps passé sur chaque bloc ;
- **Étape suivante**, avec le bouton **NEXT** (2), passe tout de suite au bloc suivant.

Le pas à pas aide à comprendre l'ordre dans lequel les blocs s'exécutent, et à trouver celui qui ne fait pas ce qui était prévu.

## Les variables

Le bouton **Variables** du simulateur affiche les variables du programme, avec leur valeur et leur type. Avec un programme qui compte les tours d'une boucle dans une variable `compteur`, l'écran simulé affiche « 9 tours » et le tableau donne la valeur de `compteur` :

![Le simulateur avec le panneau des variables : l'écran affiche 9 tours, et le tableau Nom de la variable, Valeur, Type donne compteur, 8, int](/img/software/blocs/outils-simulateur-variables.webp)

Sur la carte, le bouton **Variables** sous la console fait le même travail : voir [Le panneau des variables](./console.md#le-panneau-des-variables).

## Le mode câblage

Le bouton **Passer en mode câblage** montre la carte avec ses connecteurs, dans une vue à part :

![Le mode câblage : la carte STeaMi vue avec ses connecteurs, et la barre de commandes du simulateur](/img/software/blocs/outils-simulateur-cablage.webp)

## Voir aussi

- [L'éditeur de blocs](./editeur.md) : assembler le programme à simuler.
- [Téléverser et installer MicroPython](./televerser.md) : passer du simulateur à la carte.
