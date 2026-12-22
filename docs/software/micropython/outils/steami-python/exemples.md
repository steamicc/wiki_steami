---
title: Les exemples
sidebar_position: 5
description: Chercher un exemple MicroPython dans l'éditeur STeaMi Python, l'essayer dans le simulateur ou sur la carte et en faire un projet.
---

# Les exemples

L'onglet **Exemples**, dans le panneau de gauche, réunit les programmes du dépôt [micropython-steami-sample](https://github.com/steamicc/micropython-steami-sample) : LED et boutons, écran, capteurs, jeux, radio, modules Jacdac, fiches pour la classe. Trois groupes aident à choisir :

- **Pour commencer** rassemble les plus simples ;
- **Bases de Python** montre une notion par programme : variables, conditions, boucles, listes, fonctions. Le wiki les explique, avec un défi pour chacun (voir [Bases de Python](../../apprendre/bases/index.md)) ;
- **Petits projets** propose des jeux, des mesures et des animations sans montage (voir [Réaliser un projet](../../projets/index.md)).

## Chercher et essayer

![L'onglet Exemples avec 7 pastilles : 1 la recherche « thermomètre », 2 l'exemple choisi, Afficher un thermomètre très lisible, 3 le bouton Ouvrir dans un nouveau projet, 4 le choix Simulateur ou Carte, 5 le bouton Essayer, 6 le code en lecture seule, 7 le bouton Fermer l'aperçu](/img/software/steami-python/exemples.webp)

1. **Chercher** un mot (1) : le nom d'un capteur, d'un jeu, d'un composant. Les accents et les majuscules ne comptent pas. Avec plusieurs mots, seuls les exemples qui les contiennent tous restent.
2. Cliquer sur un exemple (2). Son **aperçu** remplace le code du projet à l'écran, sans le modifier : ce que fait le programme, le matériel nécessaire, une page pour aller plus loin, et le code en lecture seule (6).
3. Choisir la suite :
   - **Essayer** (5) lance l'exemple tel quel, sans créer de projet ni rien enregistrer. Le choix **Simulateur / Carte** (4), juste à côté, dit où : dans le [simulateur](./simulateur/index.md), sans carte, ou sur la carte branchée ;
   - **Ouvrir dans un nouveau projet** (3) en fait une copie à modifier ;
   - **Fermer l'aperçu** (7) revient au projet.

Après **Ouvrir dans un nouveau projet**, un message propose de revenir au projet précédent, qui reste enregistré dans le navigateur.

## Les exemples qui demandent une précaution

L'aperçu prévient quand un exemple ne se lance pas comme les autres :

| Ce que dit l'aperçu                                | Ce qu'il faut faire                                                                                                                            |
| -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| L'exemple est réservé à une ou deux révisions      | Ne le lancer que sur la carte indiquée (voir [Révisions de la carte](../../../../hardware/revisions.md))                                       |
| Ce programme modifie la carte de façon durable     | Lire ce qui sera modifié avant de cliquer sur **Lancer quand même**                                                                            |
| Essai direct impossible : fichiers trop volumineux | L'essayer dans le simulateur ; ou, pour la carte, l'ouvrir dans un nouveau projet, puis cliquer sur [Envoyer](./carte.md#envoyer-sur-la-carte) |

Le simulateur ne connaît pas encore tous les composants : quand un exemple utilise une fonction qui n'est pas simulée, la console le dit et propose **Essayer sur la carte**. Voir [Ce qui n'est pas simulé](./simulateur/vers-la-carte.md#ce-qui-nest-pas-simulé).

Les exemples de radio s'essaient avec une carte radio virtuelle, ou avec un deuxième onglet qui sert de deuxième carte (voir [Faire communiquer deux cartes](./simulateur/radio-bluetooth.md#faire-communiquer-deux-cartes)). Ceux qui écoutent un thermomètre Xiaomi s'essaient avec un [thermomètre virtuel](./simulateur/radio-bluetooth.md#ajouter-un-thermomètre-bluetooth), et ceux qui attendent un téléphone, avec un [téléphone virtuel](./simulateur/radio-bluetooth.md#connecter-un-téléphone).

Les exemples Jacdac tournent aussi dans le simulateur, qui branche leurs modules (voir [Brancher des modules Jacdac](./simulateur/connecteur-modules.md#brancher-des-modules-jacdac)). Sur la carte, l'éditeur [installe d'abord la bibliothèque](./carte.md#bibliotheques).

## Depuis une page du wiki

Dans le wiki, le lien **Ouvrir dans STeaMi Python** accompagne les programmes qui ont le bouton **Essayer sur la carte**. Pour un programme de ce dépôt, il ouvre l'aperçu de l'exemple ; pour les autres, il crée un projet qui contient le programme. Sous un programme en blocs, il ouvre le même exemple écrit en MicroPython.

L'adresse d'un exemple peut aussi se donner à une classe : elle a la forme `https://python.steami.cc/?exemple=ecran/montre`, avec le dossier de l'exemple à la fin.

## Voir aussi

- [Exemples à essayer](../../reference/exemples/index.md) : les exemples de la bibliothèque, expliqués dans le wiki.
- [Bases de Python](../../apprendre/bases/index.md) et [Réaliser un projet](../../projets/index.md) : des programmes courts, avec un défi et sa solution.
- [Réaliser un projet](../../projets/index.md) : des programmes plus complets.
