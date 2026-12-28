---
title: L'éditeur de blocs
sidebar_position: 2
description: "Les catégories, la recherche, les formes de blocs et l'aide de makecode.steami.cc."
---

import TOCInline from '@theme/TOCInline';

# L'éditeur de blocs

<TOCInline toc={toc} />

## L'espace de travail

Un nouveau projet contient deux blocs :

- **au démarrage** : les blocs qu'il contient s'exécutent une seule fois, au lancement ;
- **répéter indéfiniment** : les blocs qu'il contient recommencent sans fin. MakeCode laisse une courte pause entre deux tours.

Un bloc posé ailleurs est grisé : il ne fait rien tant qu'il n'est pas emboîté.

## Les blocs qui attendent un événement

Certains blocs contiennent d'autres blocs et commencent par **quand** : **quand le bouton …** (Boutons), **quand la température … dépasse …** (Capteurs), et les blocs qui reçoivent un message par **Radio**. Ils se posent à part, à côté de **répéter indéfiniment**, et s'exécutent au moment où l'événement arrive.

C'est la principale différence avec Vittascience, où le programme vérifie lui-même les boutons dans sa boucle.

## Les catégories

Un clic sur une catégorie ouvre ses blocs, à glisser dans l'espace de travail :

![La catégorie Capteurs ouverte : les groupes Réagir à un seuil, Climat et Distance, avec les blocs température, humidité relative, pression, point de rosée, altitude et distance](/img/software/makecode/palette.webp)

| Catégorie                                          | Ce qu'on y trouve                                                  | Page                                                                                                  |
| -------------------------------------------------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| **LED**, **Boutons**, **Pastilles**                | la LED de couleur, les sept boutons, les pastilles à toucher       | [LED, boutons et pads](../../explorer/led-boutons/index.md)                                           |
| **Écran**                                          | textes, valeurs, jauges, dessins                                   | [Écran](../../explorer/ecran/index.md)                                                                |
| **Son**                                            | notes et mélodies du buzzer                                        | [Buzzer](../../explorer/son/buzzer.md)                                                                |
| **Capteurs**                                       | climat, distance, mouvement, boussole, bruit, batterie             | [Explorer la carte](../../explorer/index.md)                                                          |
| **Broches**                                        | le connecteur en bas de la carte                                   | [Broches et bus](../../explorer/broches/index.md)                                                     |
| **Radio**                                          | les messages entre cartes                                          | [Radio](../../explorer/radio/index.md)                                                                |
| **Données**                                        | textes et courbes envoyés à l'ordinateur                           | [Données et graphiques](./donnees.md)                                                                 |
| **Boucles**, **Logique**, **Variables**, **Maths** | la programmation                                                   | [Les bases](../../apprendre/bases/index.md)                                                           |
| **Extensions**                                     | ajouter les blocs d'un module                                      | [Les extensions](./extensions.md)                                                                     |
| **Avancé**                                         | fonctions, tableaux, textes, fichier USB, informations de la carte | [Les bases](../../apprendre/bases/index.md), [Fichiers et réglages](../../explorer/fichiers/index.md) |

Sous une catégorie ouverte, **plus** montre les blocs moins courants.

## Rechercher un bloc

Écrire un mot dans **Rechercher**, au-dessus des catégories. Ici, « distance » trouve les blocs du télémètre :

![La recherche « distance » : les blocs distance et objet à moins de 100 mm, puis des blocs qui ont un rapport avec les capteurs](/img/software/makecode/recherche.webp)

## La forme d'un bloc dit où il va

- **Rectangle à encoche** (**effacer l'écran**) : une instruction, qui s'empile avec les autres.
- **Bords arrondis** (**température (°C)**) : une valeur, à glisser dans un trou rond.
- **Bords pointus** (**objet à moins de 100 mm**) : une condition, vraie ou fausse, à glisser dans **si … alors** ou **tant que**.

Le **+** au bout d'un bloc ouvre des réglages facultatifs, comme la couleur d'un texte. Une petite flèche ouvre une liste de choix.

## Modifier les blocs

- **Déplacer** : glisser un bloc entraîne ceux qui sont dessous.
- **Supprimer** : glisser le bloc sur les catégories, ou le sélectionner et appuyer sur la touche Supprimer du clavier.
- **Annuler** : la flèche en bas à droite, ou Ctrl+Z.

Un clic droit sur un bloc ouvre son menu, pour le reproduire, le copier, y attacher un commentaire ou le supprimer :

![Le menu d'un bloc : Reproduire, Copier, Ajouter un commentaire, Supprimer les blocs, Aide](/img/software/makecode/menu-bloc.webp)

**Aide** ouvre à droite une page avec des exemples du bloc, à glisser dans le programme. Ces pages sont en anglais, mais leurs blocs sont en français.

![L'aide de la LED, ouverte à droite de l'éditeur, avec un exemple en blocs](/img/software/makecode/aide.webp)

## Composer une mélodie

Dans **Son**, un clic sur les couleurs du bloc **jouer la mélodie** ouvre une grille : une colonne par temps, une ligne par note, de la plus grave en bas à la plus aiguë en haut. Le bouton de lecture fait entendre le résultat sur l'ordinateur, et **Terminé** referme la grille.

![La grille de huit notes sur huit temps du bloc jouer la mélodie, avec le tempo et les boutons de lecture et Terminé](/img/software/makecode/melodie.webp)

## Voir aussi

- [Du bloc au JavaScript](./javascript.md) : le même programme en texte
- [Le simulateur](./simulateur.md) : l'essayer aussitôt
