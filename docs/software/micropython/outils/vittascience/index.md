---
title: Vittascience
sidebar_position: 4
description: Programmer la carte STeaMi en MicroPython avec l'éditeur en ligne vittascience.steami.cc, en mode code. Quand le choisir, l'ouvrir, connecter la carte, tour de la fenêtre, passage des blocs au texte.
---

import TOCInline from '@theme/TOCInline';

# Vittascience

[vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code) est une version du site Vittascience préparée pour la carte STeaMi. Dans le navigateur, sans rien installer, elle écrit un programme en blocs ou directement en MicroPython, l'essaie dans un simulateur et l'envoie à la carte.

Cette catégorie décrit le site comme éditeur de MicroPython, en **mode code**. La programmation en blocs a sa propre section : [Blocs (Vittascience)](../../../blocs/index.md).

Les pages de cette catégorie :

1. [Premiers pas](./premiers-pas.md) : un premier programme dans le simulateur puis sur la carte, une mesure des capteurs, une courbe, puis un programme qui démarre seul ;
2. [Fichiers et bibliothèques](./fichiers/index.md) : enregistrer et rouvrir un projet, copier des fichiers sur la carte, lancer un exemple du wiki ;
3. [Dépannage](./depannage.md) : carte introuvable ou occupée, programme disparu, erreur du simulateur.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Quand choisir Vittascience

| Outil                                      | Pour qui, pour quoi                                                                                                                                     |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [STeaMi Python](../steami-python/index.md) | débuter, en classe, essayer sans carte : rien à installer, simulateur, exemples, courbes ; Chrome ou Edge pour parler à la carte                        |
| [Thonny](../thonny/index.md)               | un éditeur installé sur l'ordinateur, qui marche hors ligne et avec tout navigateur, la console et les fichiers de la carte à côté du code              |
| [mpremote](../mpremote/index.md)           | travailler dans son propre éditeur de code (VS Code, Vim…) et lancer d'une commande dans un terminal ; automatiser                                      |
| **Vittascience**                           | passer des blocs au texte et inversement : le même programme dans les deux formes, rien à installer, simulateur ; Chrome ou Edge pour parler à la carte |

Vittascience convient à qui connaît les blocs et veut passer au texte : le mode hybride montre le MicroPython à côté des blocs, et un programme écrit en texte se relit en blocs. Pour un programme écrit entièrement en texte, [STeaMi Python](../steami-python/index.md) apporte plus d'aide : plusieurs fichiers dans un projet, noms proposés pendant la frappe avec leur explication, erreurs expliquées en français.

## Ouvrir Vittascience

Aller sur [vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code) avec **Chrome** ou **Edge**, sur un ordinateur. Il n'y a rien à installer, ni compte à créer. Le premier chargement peut prendre une vingtaine de secondes.

Cliquer ensuite sur **Mode code**, `</>` en haut à droite : le texte prend toute la place. Le petit cadenas, au-dessus de ce bouton, empêche d'en sortir par erreur.

Avec un autre navigateur, l'édition et le simulateur marchent, mais la page ne peut pas parler à la carte. Sous **Linux**, l'accès à la carte s'installe une seule fois (voir [Linux : accès à la carte](../../../preparer/linux-udev.md)).

Si la carte n'a pas encore MicroPython, le site propose de l'installer au premier téléversement (voir [Installation](../../../blocs/demarrer/installation.md)).

## Connecter la carte

La carte n'est pas nécessaire pour commencer : le simulateur lance déjà les programmes. Pour parler à la vraie carte :

1. brancher la carte avec un câble USB qui transporte les données ;
2. fermer tout autre outil qui utilise la carte : Thonny, mpremote, un onglet de STeaMi Python ou du wiki. Un seul programme à la fois peut lui parler ;
3. cliquer sur **Téléverser** : le site connecte la carte, puis lui envoie le programme ;
4. dans la fenêtre du navigateur, choisir **STeaMi CMSIS-DAP**, puis cliquer sur **Connexion**.

Pour libérer la carte, cliquer sur la flèche à droite de **Téléverser**, puis sur **Déconnecter**.

## La fenêtre de Vittascience

![Vittascience en mode code : à gauche le programme de la serre en MicroPython, dessous la console qui affiche une température par seconde, à droite le simulateur, dont l'écran affiche Serre et 20 C, et son curseur Température ; en haut, les boutons Annuler, Rétablir, Ouvrir un projet, Enregistrer le projet, Téléverser, les trois modes et le simulateur](/img/software/vittascience/fenetre.webp)

| Zone                  | Rôle                                                                                                                            |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| en haut à gauche      | annuler, rétablir ; **Ouvrir un projet** (dossier) et **Enregistrer le projet** (disquette)                                     |
| **Téléverser**        | enregistrer le programme sur la carte et le lancer ; sa flèche ouvre un menu pour installer MicroPython ou déconnecter la carte |
| en haut à droite      | plein écran, paramètres, les modes **blocs**, **hybride** et **code**, et le bouton du simulateur                               |
| éditeur (au centre)   | le programme, en un seul fichier                                                                                                |
| **Console** (en bas)  | ce que le programme affiche ; à sa droite, les boutons **Graphique**, son et effacer                                            |
| sous la console       | un message à envoyer à la carte, **Variables**, **Fichiers** de la carte et **REPL**, la console interactive de MicroPython     |
| simulateur (à droite) | la carte dessinée, ses commandes et un curseur par capteur utilisé                                                              |

Les pages des blocs détaillent les outils communs aux deux façons de programmer : [console et graphique](../../../blocs/outils/console.md), [simulateur](../../../blocs/outils/simulateur.md), [fichiers de la carte](../../../blocs/outils/fichiers.md).

## Des blocs au texte, du texte aux blocs

Le **mode hybride** montre les blocs et, à côté, le MicroPython qu'ils produisent, mis à jour à chaque changement. Dans l'autre sens, un programme écrit en mode code se traduit en blocs quand on change de mode. Une ligne sans bloc équivalent devient un bloc gris **Code non traduit**, qui la garde telle quelle. Voir [Blocs, mixte et code](../../../blocs/outils/modes.md).

## Ouvrir dans Vittascience {#tester-sur-vittascience}

À côté de **Essayer sur la carte**, le bouton **Ouvrir dans Vittascience** ouvre le programme dans un nouvel onglet, dans l'éditeur en ligne Vittascience, traduit en blocs : les blocs à gauche, le code Python à droite. Une ligne sans bloc équivalent devient un bloc **Code non traduit** qui garde le code tel quel. Le simulateur de Vittascience permet d'essayer le programme sans carte, dans n'importe quel navigateur ; il ne reproduit pas forcément tous les composants de la carte.

Les fichiers annexes d'un programme (modules Python comme `show_lines.py` ou `servo.py`) l'accompagnent : ils n'apparaissent pas dans l'éditeur, mais le simulateur peut les importer, et le téléversement les copie sur la carte avec le programme. Un programme dont un fichier annexe n'est pas un module Python n'a pas ce bouton. Les programmes qui utilisent la bibliothèque `jacdac` ne l'ont pas non plus.

Le programme s'ouvre dans la version de l'interface STeaMi de Vittascience en cours de développement, en attendant sa publication sur le site de Vittascience. Les modifications faites dans Vittascience ne changent pas le wiki.

## Voir aussi

- [Premiers pas](./premiers-pas.md), pour commencer
- [STeaMi Python](../steami-python/index.md), [Thonny](../thonny/index.md) et [mpremote](../mpremote/index.md), les autres façons de programmer la carte en MicroPython
- [Utiliser Vittascience](../../../blocs/outils/index.md) : l'interface élément par élément, du côté des blocs
- [Comment fonctionne Vittascience](../../../blocs/outils/fonctionnement.md) : ce qui se passe entre un clic et la carte
