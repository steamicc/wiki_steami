---
title: Vittascience
sidebar_position: 9
---

# Vittascience

[vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code) est une version du site Vittascience préparée pour la carte STeaMi. Dans le navigateur, sans rien installer, elle écrit un programme en blocs ou directement en MicroPython et l'envoie à la carte par le câble USB.

La programmation en blocs a sa propre section : [Blocs (Vittascience)](../../blocs/index.md). Cette page décrit le site comme éditeur de MicroPython.

## Fonctionnalités

- Éditeur MicroPython (mode code), blocs seuls, ou les deux côte à côte (mode mixte).
- Téléversement du programme dans `main.py` de la carte, en un clic.
- Installation et mise à jour de MicroPython depuis le site.
- Console série, graphique des valeurs, panneau des variables, REPL et accès aux fichiers de la carte.

## Prérequis

- Chrome ou Edge sur ordinateur : le site a besoin de WebUSB et de Web Serial, que Firefox et Safari n'ont pas.
- Une carte STeaMi et un câble USB de données.

## Utilisation

1. Ouvrir [vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code), en mode code.
2. Écrire ou coller le programme MicroPython.
3. Cliquer sur **Téléverser** et choisir la carte STeaMi. Si la carte n'a pas MicroPython ou en a une version ancienne, le site propose de l'installer : voir [Installation](../../blocs/installation.md).
4. Lire la sortie du programme dans la console, sous l'éditeur.

## Ouvrir dans Vittascience {#tester-sur-vittascience}

À côté de **Essayer sur la carte**, le bouton **Ouvrir dans Vittascience** ouvre le programme dans un nouvel onglet, dans l'éditeur en ligne Vittascience, traduit en blocs : les blocs à gauche, le code Python à droite. Une ligne sans bloc équivalent devient un bloc **Code non traduit** qui garde le code tel quel. Le simulateur de Vittascience permet d'essayer le programme sans carte, dans n'importe quel navigateur ; il ne reproduit pas forcément tous les composants de la carte.

Les fichiers annexes d'un programme (modules Python comme `show_lines.py` ou `servo.py`) l'accompagnent : ils n'apparaissent pas dans l'éditeur, mais le simulateur peut les importer, et le téléversement les copie sur la carte avec le programme. Un programme dont un fichier annexe n'est pas un module Python n'a pas ce bouton. Les programmes qui utilisent la bibliothèque `jacdac` ne l'ont pas non plus.

Le programme s'ouvre dans la version de l'interface STeaMi de Vittascience en cours de développement, en attendant sa publication sur le site de Vittascience. Les modifications faites dans Vittascience ne changent pas le wiki.

## Voir aussi

- [Utiliser Vittascience](../../blocs/outils/index.md) : console, graphique, REPL et fichiers de la carte.
- [mpremote](./mpremote/index.md) : outil en ligne de commande.
- [Thonny](./thonny/index.md) : éditeur graphique local.
