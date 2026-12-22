---
title: STeaMi Python
sidebar_position: 1
description: Programmer la carte STeaMi en MicroPython avec STeaMi Python, l'éditeur en ligne python.steami.cc. Quand le choisir, l'ouvrir, connecter la carte, tour de la fenêtre élément par élément.
---

<!-- cspell:ignore Échap -->

import TOCInline from '@theme/TOCInline';

# STeaMi Python

[python.steami.cc](https://python.steami.cc) est l'éditeur MicroPython en ligne de la carte STeaMi. Il s'ouvre dans le navigateur, sans installation ni compte : écrire un programme, l'essayer dans le simulateur ou sur la carte, lire ce qu'il affiche, le garder ou le partager se font dans la même page.

Les pages de cette catégorie :

1. [Premiers pas](./premiers-pas.md) : un premier programme dans le simulateur puis sur la carte, une mesure des capteurs, une courbe, puis un programme qui démarre seul ;
2. [Projets et fichiers](./projets.md) : créer, enregistrer, rouvrir et partager un projet ;
3. [Le simulateur](./simulateur/index.md) : lancer un programme sans carte, régler les capteurs, brancher un montage, essayer la radio et le Bluetooth ;
4. [Essayer et envoyer sur la carte](./carte.md) : connecter la carte, lancer un programme, l'enregistrer sur la carte, installer une bibliothèque ;
5. [Les exemples](./exemples.md) : chercher un programme prêt à lancer et partir de lui ;
6. [Aide et référence](./aide.md) : écrire avec les noms proposés par l'éditeur, trouver une fonction et l'insérer ;
7. [Console et erreurs](./console.md) : lire la sortie, taper des commandes, comprendre une erreur ;
8. [Les courbes](./courbes.md) : tracer les nombres qu'affiche un programme ;
9. [L'analyseur logique](./analyseur.md) : observer l'état des broches au fil du temps ;
10. [Dépannage](./depannage.md) : carte introuvable ou occupée, programme qui redémarre en boucle, simulateur qui ne démarre pas.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quand choisir STeaMi Python

| Outil                                    | Pour qui, pour quoi                                                                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **STeaMi Python**                        | débuter, en classe, essayer sans carte : rien à installer, simulateur, exemples, courbes ; Chrome ou Edge pour parler à la carte                        |
| [Thonny](../thonny/index.md)             | un éditeur installé sur l'ordinateur, qui marche hors ligne et avec tout navigateur, la console et les fichiers de la carte à côté du code              |
| [mpremote](../mpremote/index.md)         | travailler dans son propre éditeur de code (VS Code, Vim…) et lancer d'une commande dans un terminal ; automatiser                                      |
| [Vittascience](../vittascience/index.md) | passer des blocs au texte et inversement : le même programme dans les deux formes, rien à installer, simulateur ; Chrome ou Edge pour parler à la carte |

STeaMi Python convient pour commencer : il ne demande ni installation ni compte, et le simulateur remplace la carte tant qu'elle n'est pas là. Tout se fait dans la même page, du premier programme à la courbe de mesures. Un projet se partage par un lien, et le mode **Présentation** l'agrandit pour la classe.

## Ouvrir STeaMi Python

Aller sur [python.steami.cc](https://python.steami.cc) avec **Chrome** ou **Edge**, sur un ordinateur. Il n'y a rien à installer. Avec un autre navigateur, l'édition, le simulateur, l'enregistrement et le partage marchent, mais la page ne peut pas parler à la carte (voir [Sans Chrome ni Edge](#sans-chrome-ni-edge)).

Sous **Linux**, une règle `udev` donne au navigateur l'accès à la carte. L'installer une seule fois (voir [Linux : accès à la carte](../../../preparer/linux-udev.md)).

Si la carte n'a pas encore MicroPython, l'éditeur propose de l'installer au premier essai (voir [Installer ou mettre à jour MicroPython](./carte.md#installer-ou-mettre-à-jour-micropython)).

## Connecter la carte

La carte n'est pas nécessaire pour commencer : le [simulateur](./simulateur/index.md) lance déjà les programmes. Pour parler à la vraie carte :

1. brancher la carte avec un câble USB qui transporte les données ;
2. fermer tout autre outil qui utilise la carte : Thonny, mpremote, un autre onglet. Un seul programme à la fois peut lui parler ;
3. cliquer sur l'état de la carte, en haut à droite, puis sur **Connecter la carte** ;
4. choisir la carte dans la fenêtre du navigateur, puis cliquer sur **Connexion**.

La page [Essayer et envoyer sur la carte](./carte.md#connecter-la-carte) montre ces étapes en images.

## La fenêtre de STeaMi Python

![L'éditeur STeaMi Python pendant l'exécution d'un programme, avec 17 pastilles numérotées : dans la barre du haut, le nom du projet, quatre icônes pour les projets, le choix Simulateur ou Carte, les boutons Essayer, Arrêter et Envoyer, l'état de la carte, l'aide, les boutons des panneaux et l'icône Présentation ; à gauche les onglets Fichiers, Exemples et Référence, et la section Sur la carte ; au centre les onglets des fichiers et le code ; en bas les onglets Console, Courbes et Analyseur logique, le bouton Agrandir et la ligne de commande ; à droite le simulateur, dont l'écran affiche la température](/img/software/steami-python/interface.webp)

Passer la souris sur une icône affiche son nom.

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
| 9   | **Présentation**                                               | agrandir l'éditeur pour le projeter en classe (icône d'écran de projection) : voir [Projeter en classe](#projeter-en-classe)                       |
| 10  | **Fichiers**, **Exemples**, **Référence**                      | les fichiers du projet, les [exemples](./exemples.md) à essayer, ou les [fonctions de la carte](./aide.md#longlet-référence)                       |
| 11  | **Sur la carte · /flash**                                      | les [fichiers enregistrés sur la carte](./carte.md#les-fichiers-de-la-carte)                                                                       |
| 12  | **Onglets des fichiers**                                       | passer d'un fichier du projet à l'autre                                                                                                            |
| 13  | **Code**                                                       | le fichier ouvert, en couleurs                                                                                                                     |
| 14  | **Console**, **Courbes**, **Analyseur logique**                | lire la [sortie du programme](./console.md), [la tracer](./courbes.md), [observer les broches](./analyseur.md)                                     |
| 15  | **Agrandir le panneau du bas**                                 | donner toute la place à la console, aux courbes ou à l'analyseur                                                                                   |
| 16  | **Ligne de commande**                                          | taper une [commande Python](./console.md#taper-une-commande) pour la carte                                                                         |
| 17  | **Simulateur**                                                 | la [carte simulée](./simulateur/index.md), ses boutons et les réglages de ses capteurs                                                             |

Les messages de l'éditeur (programme terminé, fichier envoyé, carte à mettre à jour) s'affichent sous le code ou sous la barre du haut.

## Adapter l'affichage

Les panneaux se redimensionnent en glissant leur bord, et se masquent avec les boutons en haut à droite (8) ou au clavier :

| Panneau                                | Windows et Linux | macOS |
| -------------------------------------- | ---------------- | ----- |
| gauche (fichiers, exemples, référence) | Ctrl+B           | Cmd+B |
| bas (console, courbes, analyseur)      | Ctrl+J           | Cmd+J |

**Agrandir le panneau du bas** (15) cache le reste le temps de lire une longue sortie ou une capture. Un second clic, ou Échap, rétablit la disposition.

Le simulateur, à droite, se masque avec son bouton seulement. Dans une fenêtre étroite, il devient le premier onglet du bas.

Dans une fenêtre plus étroite encore, le panneau de gauche se masque de lui-même pour laisser la place au code. Son bouton l'ouvre alors par-dessus le code.

## Projeter en classe

Le mode **Présentation** agrandit tout l'éditeur pour qu'un programme projeté se lise du fond de la classe.

1. Cliquer sur l'icône **Présentation** (9), un écran de projection sur pied, en haut à droite, après les boutons des panneaux. Le texte devient deux fois plus grand.
2. Régler la taille avec **A−** et **A+**, apparus à côté : de 1,5 à 3 fois.
3. Cliquer de nouveau sur l'icône **Présentation**, surlignée pendant le mode, pour revenir à l'affichage habituel.

![L'éditeur en mode Présentation, texte deux fois plus grand, avec une carte connectée : le code du programme de la serre à gauche, la console de la carte en dessous avec quatre lignes temp: 21.5, et à droite le simulateur, sa carte dessinée, son écran copié en grand à côté, la légende Simulateur : le même programme, piloté ici, et le curseur Température ; dans la barre du haut, les boutons A− et A+, et l'icône Présentation surlignée](/img/software/steami-python/presentation.webp)

Dans ce mode, le code garde au moins 55 % de la largeur, et la console montre au moins quatre lignes. L'écran du simulateur est copié en grand à côté de la carte dessinée, et l'état de la carte (6) ne montre plus que son point de couleur. Les panneaux se règlent comme d'habitude : le navigateur retient à part leur disposition en mode Présentation, la taille du texte, et si le mode était actif.

### Montrer la carte sur l'écran

La classe voit l'écran projeté, pas la carte posée sur le bureau. En mode Présentation, quand une carte est connectée et que **Carte** est choisi, **Essayer** et **Envoyer** lancent le programme sur la carte et, en même temps, dans le [simulateur](./simulateur/index.md), légendé « Simulateur : le même programme, piloté ici ». **Arrêter** arrête les deux.

Le simulateur ne lit pas les capteurs de la carte : pour montrer à la classe ce que fait le programme, régler ses curseurs et appuyer sur ses boutons à la main. La console montre la sortie de la carte.

Au premier essai, le simulateur met quelques secondes à se charger : la carte tourne alors seule, et le message « Le simulateur se prépare : il suivra le prochain essai » s'affiche. Relancer **Essayer** une fois le chargement fini.

## Écrire le code

L'éditeur colore le Python, garde le décalage d'une ligne à la suivante et numérote les lignes. Tab décale une ligne de quatre espaces, Maj+Tab la ramène. Ctrl+Z annule la dernière modification ; chaque fichier a son propre historique.

Pendant la frappe, l'éditeur [propose les noms](./aide.md) des fonctions et les explique. Il souligne aussi les [erreurs](./console.md#repérer-une-erreur-avant-de-lancer) : en rouge ce qui empêche le programme de démarrer, en orange un nom inconnu.

Tab sert au code, et à accepter le nom proposé : pour sortir de la zone de code au clavier, appuyer sur Échap, puis sur Tab.

## Sans Chrome ni Edge

L'éditeur parle à la carte par WebUSB, que seuls Chrome, Edge et les navigateurs de la même famille connaissent. Dans un autre navigateur, l'état de la carte, en haut à droite, le signale, et les boutons de la carte sont grisés. Il reste possible :

- d'écrire un programme, de le lancer dans le [simulateur](./simulateur/index.md), de l'enregistrer dans un fichier et de le partager ;
- de télécharger le firmware MicroPython avec **Télécharger le firmware**, pour l'installer en le copiant sur le lecteur **STEAMI** (voir [Installation du firmware](../../demarrer/installation.md)) ;
- de lancer le fichier enregistré avec [Thonny](../thonny/index.md) ou [mpremote](../mpremote/index.md).

## Voir aussi

- [Premiers pas](./premiers-pas.md), pour commencer
- [Thonny](../thonny/index.md), [mpremote](../mpremote/index.md) et [Vittascience](../vittascience/index.md), les autres façons de programmer la carte en MicroPython
- [Premier essai pas à pas](../../demarrer/premier-essai.md) : lancer un programme depuis une page du wiki
- [Préparer une série de cartes](../../../preparer/preparer-cartes.md) : mettre à niveau les cartes d'une classe avec cet éditeur
