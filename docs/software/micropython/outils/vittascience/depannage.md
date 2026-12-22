---
title: Dépannage de Vittascience
sidebar_label: Dépannage
sidebar_position: 3
description: Résoudre les problèmes de Vittascience avec la carte STeaMi en MicroPython. Carte introuvable ou occupée, programme disparu, module introuvable, graphique vide, erreur du simulateur.
---

<!-- cspell:ignore udev jacdac -->

import TOCInline from '@theme/TOCInline';

# Dépannage de Vittascience

<TOCInline toc={toc} maxHeadingLevel={2} />

## La carte n'apparaît pas dans la fenêtre du navigateur

- Utiliser **Chrome** ou **Edge** : le site parle à la carte par WebUSB et Web Serial, que Firefox et Safari n'ont pas.
- Le câble ne transporte peut-être que le courant : en essayer un autre, qui transporte les données. La carte branchée fait aussi apparaître un lecteur **STEAMI** : s'il n'apparaît pas, le problème vient du câble ou de la prise.
- Sous Linux, donner l'accès à la carte (voir [Linux : accès à la carte](../../../preparer/linux-udev.md)).

## La carte est déjà utilisée

Un seul programme à la fois peut parler à la carte. Fermer Thonny et mpremote, cliquer sur **Déconnecter** dans les autres onglets qui l'utilisent (STeaMi Python, le wiki), puis réessayer.

## MicroPython ne répond pas

Appuyer sur le bouton **Reset** de la carte, puis téléverser de nouveau. Si la carte n'a pas MicroPython, le site propose de l'installer (voir [Installation](../../../blocs/installation.md)).

## Le programme a disparu

Le site n'enregistre pas le programme : un rechargement de la page l'efface. S'il a été téléversé, il est encore sur la carte : cliquer sur **Fichiers**, sous la console, puis ouvrir `main.py` d'un double clic. Ensuite, l'enregistrer sur l'ordinateur à chaque étape importante (voir [Enregistrer et rouvrir un projet](./fichiers.md#enregistrer-et-rouvrir-un-projet)).

## Le programme précédent de la carte a été remplacé

**Téléverser** écrit toujours dans `main.py`. Avant d'utiliser une carte partagée, télécharger ce fichier avec le panneau **Fichiers**.

## `ImportError: no module named …`

- Un module du projet : l'importer sur la carte (voir [Un projet en plusieurs fichiers](./fichiers.md#un-projet-en-plusieurs-fichiers)). Dans le simulateur, un tel module n'existe pas.
- Un module de l'ordinateur, comme `numpy` : il n'existe pas sur la carte.
- Un nom que le firmware de la carte ne connaît pas encore : mettre à jour MicroPython.

## Une erreur dans le simulateur

Le message, sous la carte dessinée, finit par `on line` et le numéro de la ligne fautive. Il est en anglais ; [Comprendre une erreur](../steami-python/console.md#comprendre-une-erreur) explique les plus courantes. Le simulateur ne reproduit pas tous les composants de la carte : un programme juste peut n'y pas marcher, et l'essai sur la carte tranche.

## Le graphique reste vide

« Aucune données reçues » : le programme n'écrit pas la forme attendue, `@Graph:nom:valeur|`. Un `print()` ordinaire ne suffit pas (voir [Tracer une courbe](./premiers-pas.md#4-tracer-une-courbe)).

## Voir aussi

- [Dépannage](../../../preparer/depannage.md) : les problèmes de la carte, quel que soit l'outil
- [Installer MicroPython](../../installation.md)
- [Mémoire](../../avance/memoire.md) : quand la mémoire de la carte est pleine
