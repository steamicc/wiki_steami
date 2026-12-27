---
title: Fichiers de la carte
sidebar_position: 1
description: 'Savoir où garder un fichier quand on programme en blocs.'
---

# Fichiers de la carte

![Un personnage range une feuille dans un meuble à tiroirs ; un autre lit la sienne](/img/software/explorer/fichiers-flash-banniere.webp)

Le site enregistre le programme dans le fichier `main.py` de la carte, exécuté à chaque démarrage. Ce fichier est dans l'une des trois mémoires où la carte garde des données :

[![Trois mémoires : les fichiers de la carte, visibles avec un outil MicroPython ; le fichier du disque USB, visible sur le lecteur STEAMI ; la zone de configuration, lue par un programme](/img/diagrams/fichiers-flash.svg)](pathname:///img/diagrams/fichiers-flash.svg)

## Lister les fichiers et la place libre

Le panneau **Fichiers** du site liste les fichiers de la carte et la place occupée : voir [Utiliser Vittascience](../../outils/fichiers.md).

## Écrire un fichier

Aucun bloc n'écrit dans les fichiers de la carte. Pour garder des mesures, utiliser le [fichier du disque USB](./disque-usb.md), lisible directement sur l'ordinateur, ou voir [Écrire un fichier](../../../micropython/explorer/fichiers/flash.md#écrire-un-fichier) en MicroPython.

## Relire un fichier

Le panneau **Fichiers** ouvre un fichier de la carte d'un double clic, pour le lire ou le modifier.
