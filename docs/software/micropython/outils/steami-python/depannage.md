---
title: Dépannage de STeaMi Python
sidebar_label: Dépannage
sidebar_position: 13
description: Résoudre les problèmes de STeaMi Python avec la carte STeaMi. Carte introuvable ou occupée, MicroPython qui ne répond pas, programme qui redémarre en boucle, simulateur qui ne démarre pas, projet en lecture seule.
---

<!-- cspell:ignore udev jacdac -->

import TOCInline from '@theme/TOCInline';

# Dépannage de STeaMi Python

Les messages de l'éditeur sont en français et disent quoi faire. Cette page donne la cause et les autres pistes. Les erreurs d'un programme sont dans [Comprendre une erreur](./console.md#comprendre-une-erreur).

Quand la carte ne répond pas, suivre d'abord ce schéma ; les sections suivantes détaillent chaque cas :

[![Quatre questions dans l'ordre. Le navigateur est-il Chrome ou Edge ? Non : ouvrir la page dans Chrome ou Edge, en attendant, le simulateur marche partout. La carte est-elle dans la fenêtre du navigateur ? Non : changer de câble, un lecteur STEAMI doit apparaître. Un message dit-il que la carte est déjà utilisée ? Oui : fermer Thonny et mpremote, déconnecter les autres onglets. Un message dit-il que l'accès est refusé ? Oui : sous Linux, installer la règle udev. Sinon, appuyer sur Reset puis cliquer sur Essayer : l'éditeur propose d'installer MicroPython s'il manque.](/img/diagrams/steami-python-carte.svg)](pathname:///img/diagrams/steami-python-carte.svg)

<TOCInline toc={toc} maxHeadingLevel={2} />

## Les boutons de la carte sont grisés

« Ce navigateur ne sait pas parler à la carte » : utiliser **Chrome** ou **Edge**. Dans un autre navigateur, le reste de l'éditeur marche, simulateur compris (voir [Sans Chrome ni Edge](./sans-chrome.md)).

Si le message dit que la page est affichée à l'intérieur d'une autre, ouvrir [python.steami.cc](https://python.steami.cc) dans son propre onglet.

## La carte n'apparaît pas dans la fenêtre du navigateur

- Le câble ne transporte peut-être que le courant : en essayer un autre, qui transporte les données. La carte branchée fait aussi apparaître un lecteur **STEAMI** : s'il n'apparaît pas, le problème vient du câble ou de la prise.
- La carte est peut-être en mode de mise à jour de son interface (lecteur **MAINTENANCE** au lieu de **STEAMI**) : voir [Mettre à jour l'interface USB](../../../preparer/mettre-a-jour-daplink.md).

## Accès à la carte refusé par le système

Sous Linux, il manque sans doute la règle `udev` : l'installer une fois (voir [Linux : accès à la carte](../../../preparer/linux-udev.md)), puis rebrancher la carte. Sinon, un autre programme utilise la carte.

## La carte est déjà utilisée

Un seul programme à la fois peut parler à la carte. Fermer Thonny et mpremote, cliquer sur **Déconnecter** dans les autres onglets qui l'utilisent (l'éditeur, le wiki), puis réessayer.

## MicroPython ne répond pas

Appuyer sur le bouton **Reset** de la carte, puis réessayer. Si la carte n'a pas MicroPython, cliquer sur **Essayer** : l'éditeur propose de l'installer (voir [Installer ou mettre à jour MicroPython](./carte.md#installer-ou-mettre-à-jour-micropython)).

## Le programme de la carte redémarre en boucle

Le `main.py` de la carte se termine par `sys.exit()`, ou appelle `machine.reset()`. L'éditeur tente de l'interrompre, 30 secondes au plus : garder l'onglet visible pendant ce temps. Retirer ensuite cette ligne, puis envoyer de nouveau.

Si l'éditeur n'y arrive pas, fermer les autres onglets et réessayer. En dernier recours, réinstaller MicroPython supprime ce programme, avec tous les fichiers de la carte.

## La carte a été déconnectée pendant une action

La rebrancher, puis recommencer l'action. Pendant un envoi, le fichier interrompu garde son ancienne version ou la nouvelle, jamais la moitié d'une.

## Module absent de la carte

- Un module du projet : vérifier qu'il est dans la liste **Fichiers**, sous le nom écrit après `import`.
- Un module de l'ordinateur, comme `numpy` : il n'existe pas sur la carte.
- La bibliothèque `jacdac`, ou sur une V1a ou une V1b les pilotes `apds9960`, `wsen_hids` et `wsen_pads` : l'éditeur les installe lui-même, mais l'ordinateur doit être connecté à internet (voir [Installer une bibliothèque](./carte.md#bibliotheques)).
- Un nom que le firmware de la carte ne connaît pas encore : mettre à jour MicroPython.

## Une fonction n'existe pas dans le simulateur

Le programme est juste, mais il lui faut une vraie carte. La brancher, puis cliquer sur **Essayer sur la carte** (voir [Ce qui n'est pas simulé](./simulateur/vers-la-carte.md#ce-qui-nest-pas-simulé)).

## Le simulateur ne démarre pas

| Message                                                                       | Solution                                                                                               |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| « Impossible de charger le simulateur »                                       | Vérifier la connexion à internet, puis cliquer sur **Réessayer**                                       |
| « Le simulateur ne peut pas démarrer dans une page intégrée à un autre site » | Ouvrir [python.steami.cc](https://python.steami.cc) dans son propre onglet                             |
| « Le simulateur n'a pas pu démarrer : recharger la page »                     | Recharger la page ; si le message revient, quitter la navigation privée ou essayer un autre navigateur |

## Rien ne s'affiche

- Dans la console : le programme n'affiche que ce qu'il écrit avec `print()`. Vérifier aussi que le choix **Simulateur / Carte** est le bon : chacun a sa propre sortie.
- Dans les courbes : les lignes contiennent autre chose que des nombres (voir [Ce que le programme doit afficher](./courbes.md#ce-que-le-programme-doit-afficher)).
- Dans l'analyseur logique : voir [Quand rien ne s'affiche](./analyseur/index.md#quand-rien-ne-saffiche) pour les échanges, [Quand la capture n'aboutit pas](./analyseur/broches.md#quand-la-capture-naboutit-pas) pour les broches.

## Le projet est en lecture seule

Il est déjà ouvert dans un autre onglet ou une autre fenêtre. Le fermer là-bas permet de le modifier ici aussitôt (voir [Le même projet dans deux onglets](./projets.md#le-même-projet-dans-deux-onglets)).

## Voir aussi

- [Dépannage](../../../preparer/depannage.md) : les problèmes de la carte, quel que soit l'outil
- [Préparer une série de cartes](../../../preparer/preparer-cartes/index.md) : mettre à jour l'interface USB, la pile radio et MicroPython
- [Mémoire](../../explorer/avance/memoire.md) : quand la mémoire de la carte est pleine
