---
title: Les exemples
sidebar_position: 4
description: Chercher un exemple MicroPython dans l'éditeur STeaMi Python, l'essayer sur la carte et en faire un projet.
---

# Les exemples

L'onglet **Exemples**, dans le panneau de gauche, réunit les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) : LED et boutons, écran, capteurs, jeux, radio, modules Jacdac, fiches pour la classe. Le groupe **Pour commencer** rassemble les plus simples.

## Chercher et essayer

![L'onglet Exemples avec 6 pastilles : 1 la recherche « distance », 2 l'exemple choisi, Mesurer une distance, 3 le bouton Ouvrir dans un nouveau projet, 4 le bouton Essayer sur la carte, 5 le code en lecture seule, 6 le bouton Fermer l'aperçu](/img/software/steami-python/exemples.png)

1. **Chercher** un mot (1) : le nom d'un capteur, d'un jeu, d'un composant. Les accents et les majuscules ne comptent pas. Avec plusieurs mots, seuls les exemples qui les contiennent tous restent.
2. Cliquer sur un exemple (2). Son **aperçu** remplace le code du projet à l'écran, sans le modifier : ce que fait le programme, le matériel nécessaire, une page pour aller plus loin, et le code en lecture seule (5).
3. Choisir la suite :
   - **Essayer sur la carte** (4) lance l'exemple tel quel sur la carte branchée, sans rien enregistrer ;
   - **Ouvrir dans un nouveau projet** (3) en fait une copie à modifier, ou à lancer sans carte dans le [simulateur](./simulateur.md) ;
   - **Fermer l'aperçu** (6) revient au projet.

Après **Ouvrir dans un nouveau projet**, un message propose de revenir au projet précédent, qui reste enregistré dans le navigateur.

## Les exemples qui demandent une précaution

L'aperçu prévient quand un exemple ne se lance pas comme les autres :

| Ce que dit l'aperçu                                | Ce qu'il faut faire                                                                                      |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| L'exemple est réservé à une ou deux révisions      | Ne le lancer que sur la carte indiquée (voir [Révisions de la carte](../../../../hardware/revisions.md)) |
| Ce programme modifie la carte de façon durable     | Lire ce qui sera modifié avant de cliquer sur **Lancer quand même**                                      |
| Essai direct impossible : fichiers trop volumineux | L'ouvrir dans un nouveau projet, puis cliquer sur [Envoyer](./carte.md#envoyer-sur-la-carte)             |

Les exemples Jacdac se lancent comme les autres : l'éditeur [installe la bibliothèque](./carte.md#bibliotheques) sur la carte.

## Depuis une page du wiki

Dans le wiki, le lien **Ouvrir dans STeaMi Python** accompagne les programmes qui ont le bouton **Essayer sur la carte**. Pour un programme de ce dépôt, il ouvre l'aperçu de l'exemple ; pour les autres, il crée un projet qui contient le programme. Sous un programme en blocs, il ouvre le même exemple écrit en MicroPython.

L'adresse d'un exemple peut aussi se donner à une classe : elle a la forme `https://python.steami.cc/?exemple=ecran/montre`, avec le dossier de l'exemple à la fin.

## Voir aussi

- [Exemples à essayer](../../exemples/index.md) : les exemples de la bibliothèque, expliqués dans le wiki.
- [Activités](../../activites/index.md) : des programmes plus complets.
