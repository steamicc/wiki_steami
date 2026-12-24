---
title: Ouvrir un programme du wiki dans Vittascience
sidebar_label: Ouvrir un programme du wiki
sidebar_position: 4
description: "Le lien Ouvrir dans Vittascience des pages MicroPython du wiki : ce qu'il ouvre, ce que devient le code traduit en blocs, et les programmes qui n'ont pas ce lien."
---

# Ouvrir un programme du wiki dans Vittascience

Au-dessus du programme, à droite de **Essayer sur la carte**, une ligne commence par « Ouvrir dans ». Son lien **Vittascience** ouvre le programme dans un nouvel onglet, dans l'éditeur en ligne Vittascience, traduit en blocs : les blocs à gauche, le code Python à droite. Une ligne sans bloc équivalent devient un bloc **Code non traduit** qui garde le code tel quel. Le simulateur de Vittascience permet d'essayer le programme sans carte, dans n'importe quel navigateur ; il ne reproduit pas forcément tous les composants de la carte.

![Au-dessus d'un programme du wiki, le bouton Essayer sur la carte et, à droite, les liens Ouvrir dans STeaMi Python et Vittascience](/img/software/vittascience/bouton-wiki.webp)

Les fichiers annexes d'un programme (modules Python comme `show_lines.py` ou `servo.py`) l'accompagnent : ils n'apparaissent pas dans l'éditeur, mais le simulateur peut les importer, et le téléversement les copie sur la carte avec le programme. Un programme dont un fichier annexe n'est pas un module Python n'a pas ce lien. Les programmes qui utilisent la bibliothèque `jacdac` ne l'ont pas non plus.

Le programme s'ouvre dans la version de l'interface STeaMi de Vittascience en cours de développement, en attendant sa publication sur le site de Vittascience. Les modifications faites dans Vittascience ne changent pas le wiki.

## Voir aussi

- [Lancer un exemple du wiki](./fichiers/exemple.md), étape par étape
- [Le bouton Essayer sur la carte](../essayer-sur-la-carte.md) : lancer le programme sans quitter le wiki
