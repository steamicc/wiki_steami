---
title: L'éditeur de blocs
sidebar_position: 2
description: Les palettes, la recherche et la construction pas à pas d'un programme en blocs sur vittascience.steami.cc.
---

import TOCInline from '@theme/TOCInline';

# L'éditeur de blocs

<TOCInline toc={toc} />

## L'espace de travail

À l'ouverture, l'espace de travail contient deux blocs verts :

- **Au démarrage** : les blocs qu'il contient s'exécutent une seule fois, au lancement du programme ;
- **Répéter indéfiniment** : les blocs qu'il contient s'exécutent en boucle, sans fin.

Un bloc posé en dehors de ces deux blocs ne fait rien : il doit s'emboîter dans l'un d'eux, ou sous un bloc qui y est déjà.

## Les palettes

À gauche, la boîte à outils range les blocs par palettes : Affichage, Entrées/Sorties, Communication, Capteurs et Actionneurs pour la carte, IA, puis Logique, Boucles, Math, Texte, Variables, Listes, Fonctions et Exceptions pour la programmation. Une flèche à droite d'une palette ouvre ses sous-catégories. Un clic sur une catégorie déplie ses blocs dans un volet, d'où ils se glissent sur l'espace de travail.

![La palette Capteurs ouverte : (1) la catégorie Capteurs, (2) la sous-catégorie STeaMi, (3) le volet avec les blocs de la carte rangés par composant : Distance (VL53L1X : distance, objet à moins de … mm), puis Mouvement (ISM330DL : accélération, valeurs des 3 axes, force totale, orientation, position de la carte, carte secouée, chute libre)](/img/software/blocs/outils-palette.webp)

Les blocs propres à la carte sont dans les sous-catégories **STeaMi** (1 et 2 sur l'image). Les autres sous-catégories, comme Gaz ou Météo, servent aux modules Grove à brancher. La forme d'un bloc dit où il se place :

- un bloc avec une encoche en haut et une languette en bas (**effacer l'écran**) est une instruction : il s'empile avec les autres ;
- un bloc arrondi aux deux bouts (**[VL53L1X] distance**) donne une valeur : il se glisse dans le trou d'un autre bloc.

Les palettes propres à la carte et la page qui décrit leurs blocs :

| Palette         | Ce qu'on y trouve                                                | Page                                                                                                                      |
| --------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Affichage       | écran rond (formes, texte, widgets) et LED de la carte           | [Écran](../../explorer/ecran/index.md), [Entrées et sorties](../../explorer/led-boutons/leds.md)                          |
| Entrées/Sorties | boutons, pads, version de la carte, temps, broches               | [LED, boutons et pads](../../explorer/led-boutons/index.md), [Reconnaître la carte](../../explorer/avance/carte/index.md) |
| Communication   | console, graphique, son sur l'ordinateur, Bluetooth, fichier USB | [Broches et bus](../../explorer/broches/index.md), [Fichiers et réglages](../../explorer/fichiers/index.md)               |
| Capteurs        | les capteurs de la carte, puis des modules Grove à brancher      | [Explorer la carte](../../explorer/index.md)                                                                              |
| Actionneurs     | buzzer de la carte (Musique), servomoteurs et relais à brancher  | [Buzzer](../../explorer/son/buzzer.md), [Entrées et sorties](../../explorer/broches/connecteur/index.md)                  |

## Rechercher un bloc

Le champ **Rechercher**, en haut de la boîte à outils, filtre les palettes : il ne garde que celles qui contiennent un bloc dont le nom correspond. Ici, « température » garde Affichage, Entrées/Sorties, Communication et Capteurs.

![La recherche « température » : seules les palettes Affichage, Entrées/Sorties, Communication et Capteurs restent dans la boîte à outils](/img/software/blocs/outils-recherche.webp)

## Assembler un programme pas à pas

Le programme du [premier essai](../../demarrer/premier-essai.md) s'assemble en trois étapes, dans **Répéter indéfiniment**.

**1. Effacer et écrire un titre.** Glisser **effacer l'écran** (Affichage › STeaMi) dans **Répéter indéfiniment**, puis **afficher le titre** dessous. Cliquer dans le texte du titre pour écrire « Bonjour ».

![Étape 1 : répéter indéfiniment effacer l'écran, afficher le titre Bonjour](/img/software/blocs/construire-1.svg)

**2. Afficher la température.** Ajouter **afficher la valeur** (Affichage › STeaMi). Glisser **arrondir … avec … décimale(s)** (Math › Arrondis) dans son premier trou, puis **[BME280] humidité** (Capteurs › STeaMi) dans le trou de l'arrondi, et choisir **température** dans son menu. Écrire « °C » dans l'entrée **unité**. Le bouton **+** du bloc montre d'autres réglages, comme la position et la couleur : ils ne servent pas ici. Finir par **actualiser l'écran**, sans quoi rien n'apparaît.

![Étape 2 : on ajoute afficher la valeur arrondie de la température avec 1 décimale, unité °C, puis actualiser l'écran](/img/software/blocs/construire-2.svg)

**3. Écrire dans la console et attendre.** Ajouter **écrire dans la console** (Communication › Connexion série) avec un second bloc **[BME280] température**, puis **attendre 1 seconde(s)** (Entrées/Sorties › Temps).

![Étape 3 : on ajoute écrire dans la console la température, puis attendre 1 seconde](/blocs/carte__premier-programme.svg)

Le programme est prêt : **Téléverser** l'envoie à la carte (voir [Téléverser](./televerser.md)), et le [simulateur](./simulateur.md) l'essaie sans carte.

## Modifier les blocs

- **Déplacer** : glisser un bloc entraîne avec lui tous les blocs empilés dessous.
- **Supprimer** : glisser le bloc sur la corbeille, en bas à droite, ou le sélectionner et appuyer sur la touche Supprimer du clavier. La corbeille garde les blocs supprimés : un clic dessus les montre, et ils se glissent de nouveau sur l'espace de travail.
- **Annuler** une modification : la flèche en haut à gauche, ou Ctrl+Z.

Un clic droit sur un bloc ouvre son menu :

![Le menu d'un bloc après un clic droit : Dupliquer, Ajouter un commentaire, Entrées externes, Réduire le bloc, Désactiver le bloc, Supprimer 3 blocs, Aide et Copier dans le sac à dos](/img/software/blocs/outils-menu-bloc.webp)

| Entrée                       | Ce qu'elle fait                                                                                 |
| ---------------------------- | ----------------------------------------------------------------------------------------------- |
| **Dupliquer**                | crée une copie du bloc, avec les blocs qu'il contient                                           |
| **Ajouter un commentaire**   | attache une note au bloc, pour expliquer le programme                                           |
| **Entrées externes**         | range les réglages du bloc sur plusieurs lignes ; **Entrées en ligne** les remet côte à côte    |
| **Réduire le bloc**          | replie le bloc sur une ligne, pour gagner de la place                                           |
| **Désactiver le bloc**       | garde le bloc sans l'exécuter, le temps d'un essai                                              |
| **Supprimer**                | supprime le bloc et ceux qu'il contient                                                         |
| **Aide**                     | ouvre l'aide du bloc                                                                            |
| **Copier dans le sac à dos** | range une copie dans le sac à dos, en haut à droite, pour la réutiliser dans un autre programme |

## Voir aussi

- [Les blocs STeaMi par page](../../index.md) : écran, capteurs, entrées et sorties, communication, stockage.
- [Blocs, mixte et code](./modes.md) : le MicroPython que produisent les blocs.
