---
title: Vittascience
sidebar_position: 9
---

# Vittascience

[vittascience.steami.cc](https://vittascience.steami.cc/steami/?mode=code) est une version du site Vittascience préparée pour la carte STeaMi. Dans le navigateur, sans rien installer, elle écrit un programme en blocs ou directement en MicroPython et l'envoie à la carte par le câble USB.

La programmation en blocs a sa propre section : [Blocs (Vittascience)](../../blocs/). Cette page décrit le site comme éditeur de MicroPython.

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
3. Cliquer sur **Téléverser** et choisir la carte STeaMi. Si la carte n'a pas MicroPython ou en a une version ancienne, le site propose de l'installer : voir [Installation](../../blocs/installation).
4. Lire la sortie du programme dans la console, sous l'éditeur.

Le bouton **Tester sur Vittascience** des pages MicroPython du wiki ouvre le programme de la page sur le site, traduit en blocs, avec le code à côté : voir [Tester sur Vittascience](../essayer#tester-sur-vittascience).

## Voir aussi

- [Utiliser Vittascience](../../blocs/outils/) : console, graphique, REPL et fichiers de la carte.
- [mpremote](./mpremote) : outil en ligne de commande.
- [Thonny](./thonny) : éditeur graphique local.
