---
title: Essayer et envoyer sur la carte
sidebar_position: 3
description: Connecter la carte STeaMi à l'éditeur STeaMi Python, essayer un programme, l'enregistrer sur la carte, installer MicroPython et gérer les fichiers de la carte.
---

<!-- cspell:ignore jacdac -->

import TOCInline from '@theme/TOCInline';

# Essayer et envoyer sur la carte

Cette page concerne la vraie carte. Pour lancer un programme sans elle, voir [Le simulateur](./simulateur.md).

<TOCInline toc={toc} maxHeadingLevel={2} />

## Connecter la carte

1. Brancher la carte à l'ordinateur avec un câble USB qui transporte les données.
2. Fermer Thonny, `mpremote` et les autres pages qui utilisent la carte : un seul programme à la fois peut lui parler.
3. Cliquer sur l'état de la carte, en haut à droite, puis sur **Connecter la carte**. **Essayer** la connecte aussi quand **Carte** est choisi à sa gauche.
4. Dans la fenêtre du navigateur, choisir la carte, puis cliquer sur **Connexion** (voir [la capture du premier essai](../../premier-essai.md)).

![Le haut de la page : un clic sur l'état « Carte non connectée » ouvre une boîte avec le bouton Connecter la carte](/img/software/steami-python/connexion.webp)

L'état passe à **Carte connectée**, et **Essayer** lance désormais les programmes sur la carte. Dans la même boîte, **Déconnecter** libère la carte pour un autre outil.

## Essayer ou envoyer

Deux boutons lancent le programme, avec une différence importante :

|                                  | **Essayer**                                   | **Envoyer**                                                      |
| -------------------------------- | --------------------------------------------- | ---------------------------------------------------------------- |
| Où va le programme               | en mémoire, pour un essai                     | dans les fichiers de la carte (`/flash`)                         |
| Après un redémarrage de la carte | il a disparu                                  | il démarre tout seul, même sans ordinateur                       |
| Programme déjà enregistré        | il n'est pas modifié                          | il est remplacé, après une question s'il vient d'un autre projet |
| Quand l'utiliser                 | pendant la mise au point, à chaque changement | quand le programme est prêt, pour un objet autonome              |

## Essayer

Quand **Carte** est choisi, **Essayer** lance `main.py` avec les autres fichiers du projet. Ce que le programme affiche avec `print()` apparaît dans la [console](./console.md). Un programme déjà en cours est arrêté avant.

**Arrêter**, le carré à côté d'**Essayer**, interrompt le programme, comme Ctrl-C.

Un programme essayé peut tout de même écrire dans les fichiers de la carte, s'il le demande. Quand le projet contient un fichier `.txt`, `.json` ou `.csv`, le programme lit et écrit ses fichiers **en mémoire** : un fichier de mesures créé ainsi disparaît au redémarrage. Pour le garder, utiliser **Envoyer**.

Les fichiers autres que `main.py` passent par un petit disque en mémoire. S'ils n'y tiennent pas, l'éditeur le signale : réduire le projet, ou l'envoyer sur la carte.

## La bibliothèque Jacdac {#bibliotheques}

Les modules de la carte sont déjà dans MicroPython, sauf la bibliothèque `jacdac`. Quand le programme l'importe, **Essayer** et **Envoyer** l'installent d'abord dans `/flash/lib`, ou la mettent à jour. Le message « Installation de jacdac… » s'affiche pendant la copie.

Elle reste ensuite sur la carte : les essais suivants démarrent sans attendre. L'ordinateur doit être connecté à internet pour l'installer.

## Envoyer sur la carte

**Envoyer** copie tous les fichiers du projet dans `/flash`, `main.py` en dernier, puis redémarre la carte, qui lance le programme. La console continue d'afficher sa sortie.

Les fichiers de la carte qui ne font pas partie du projet ne sont pas touchés. Quand l'envoi remplacerait un fichier que ce projet n'a pas lui-même envoyé, l'éditeur demande quoi faire :

![La fenêtre Remplacer des fichiers de la carte : la carte contient déjà un fichier main.py différent de celui du projet ; boutons Télécharger d'abord, Annuler, Remplacer et envoyer](/img/software/steami-python/remplacer.webp)

**Télécharger d'abord** enregistre sur l'ordinateur les fichiers qui vont être remplacés. C'est le bon choix avec une carte partagée : le programme présent est peut-être celui d'un autre groupe.

Ne pas débrancher la carte pendant l'envoi. Si cela arrive, la rebrancher et envoyer de nouveau : un fichier interrompu garde son ancienne version ou la nouvelle, jamais la moitié d'une.

## Installer ou mettre à jour MicroPython

Quand la carte n'a pas MicroPython, ou une version plus ancienne que celle de l'éditeur, **Essayer** et **Envoyer** proposent de l'installer :

![La fenêtre Installer MicroPython : la carte ne semble pas avoir MicroPython, l'installation dure moins d'une minute, elle efface tout ce que contient la carte ; boutons Annuler et Installer MicroPython](/img/software/steami-python/installation.webp)

L'installation dure moins d'une minute, sans débrancher la carte ni fermer la page. **Elle efface les fichiers de la carte.**

Quand MicroPython est présent mais ancien, la fenêtre offre deux autres choix :

- **Télécharger les fichiers de la carte d'abord**, pour en garder une copie ;
- **Continuer sans mettre à jour**, pour lancer le programme sans rien effacer. Certains modules peuvent alors manquer.

Le bouton indique la version installée, celle que suit l'éditeur. Une ligne sous le code signale aussi une interface USB (DAPLink) à mettre à jour ou une pile radio à installer, avec le lien **Préparer la carte** : voir [Préparer une série de cartes](../../../preparer/preparer-cartes.md).

## Les fichiers de la carte

La section **Sur la carte · /flash**, sous les fichiers du projet, montre ce que la carte garde. Cliquer sur **Lire les fichiers** : la lecture arrête le programme en cours.

<img src="/img/software/steami-python/fichiers-carte.webp" alt="Le panneau Fichiers avec, sous le projet, la section Sur la carte : boot.py, capteurs.py, main.py et mesures.csv, leur taille, et pour chacun un menu « … » qui propose Télécharger et Supprimer ; en bas, le bouton Tout télécharger" width="218" />

| Action                           | Ce qu'elle fait                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------- |
| Clic sur le nom                  | ouvre le fichier dans un **nouveau projet**, dont le nom finit par « (carte) »      |
| Menu **…**, **Télécharger**      | copie le fichier sur l'ordinateur, par exemple des mesures à ouvrir dans un tableur |
| Menu **…**, **Supprimer**        | supprime le fichier de la carte, après confirmation                                 |
| **Tout télécharger**             | copie tous les fichiers dans une archive `.zip`                                     |
| **Actualiser** (la flèche ronde) | relit la liste, par exemple après un programme qui a écrit un fichier               |

Laisser `boot.py` en place : il fait partie du démarrage de MicroPython.

Modifier un fichier ouvert depuis la carte ne change pas la carte : il faut l'y envoyer de nouveau.

## En cas de problème

| Symptôme                                              | Solution                                                                                                        |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| La carte n'apparaît pas dans la fenêtre du navigateur | Essayer un autre câble USB ; sous Linux, installer la [règle udev](../../../preparer/linux-udev.md)             |
| « MicroPython ne répond pas sur cette carte »         | Appuyer sur le bouton **Reset** de la carte, puis réessayer                                                     |
| « Le programme de la carte redémarre en boucle »      | Laisser l'éditeur tenter de l'interrompre, page visible ; retirer ensuite le `sys.exit()` à la fin du programme |
| La carte a été déconnectée pendant une action         | La rebrancher, puis recommencer l'action                                                                        |

Les autres cas sont dans le [Dépannage](../../../preparer/depannage.md).

## Voir aussi

- [Fichiers de la carte](../../stockage/fichiers.md) : lire et écrire des fichiers dans un programme.
- [Console et erreurs](./console.md) : suivre le programme lancé.
