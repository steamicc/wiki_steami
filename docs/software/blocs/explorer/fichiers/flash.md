---
title: Fichiers de la carte
sidebar_position: 1
description: 'Savoir où garder un fichier quand on programme en blocs.'
---

# Fichiers de la carte

<ChoixEditeur />

![Un personnage range une feuille dans un meuble à tiroirs ; un autre lit la sienne](/img/software/explorer/fichiers-flash-banniere.webp)

<Vittascience>

Le site enregistre le programme dans le fichier `main.py` de la carte, exécuté à chaque démarrage. Ce fichier est dans l'une des trois mémoires où la carte garde des données :

[![Trois mémoires : les fichiers de la carte, visibles avec un outil MicroPython ; le fichier du disque USB, visible sur le lecteur STEAMI ; la zone de configuration, lue par un programme](/img/diagrams/fichiers-flash.svg)](pathname:///img/diagrams/fichiers-flash.svg)

</Vittascience>

<MakeCode>

Un programme envoyé par MakeCode s'installe à la place de MicroPython et efface les fichiers enregistrés sur la carte. Il démarre à chaque mise sous tension. Il ne peut pas créer de fichier dans cette mémoire, mais il a les deux autres : le [fichier du disque USB](./disque-usb.md), visible sur le lecteur STEAMI, et la [zone de configuration](./configuration.md).

</MakeCode>

## Lister les fichiers et la place libre

<Vittascience>

Le panneau **Fichiers** du site liste les fichiers de la carte et la place occupée : voir [Utiliser Vittascience](../../outils/vittascience/fichiers.md).

</Vittascience>

<MakeCode>

Il n'y a pas de fichiers à lister : la mémoire ne contient que le programme.

</MakeCode>

## Écrire un fichier

<Vittascience>

Aucun bloc n'écrit dans les fichiers de la carte. Pour garder des mesures, utiliser le [fichier du disque USB](./disque-usb.md), lisible directement sur l'ordinateur, ou voir [Écrire un fichier](../../../micropython/explorer/fichiers/flash.md#écrire-un-fichier) en MicroPython.

</Vittascience>

<MakeCode>

Pour garder des mesures, utiliser le [fichier du disque USB](./disque-usb.md) : les blocs y ajoutent des lignes, lisibles directement sur l'ordinateur.

</MakeCode>

## Relire un fichier

<Vittascience>

Le panneau **Fichiers** ouvre un fichier de la carte d'un double clic, pour le lire ou le modifier.

</Vittascience>

<MakeCode>

Le fichier du disque USB se relit sur l'ordinateur, pas dans le programme : voir [Lire le fichier](./disque-usb.md#lire-le-fichier).

</MakeCode>
