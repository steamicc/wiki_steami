---
title: Comment mpremote parle à la carte
sidebar_label: Fonctionnement
sidebar_position: 6
description: 'Ce qui se passe entre une commande mpremote et la carte STeaMi : le port série, et ce que devient le programme qui tournait.'
---

<!-- cspell:ignore usbmodem -->

# Comment mpremote parle à la carte

[![Le chemin d'une commande mpremote : dans un terminal de l'ordinateur, mpremote envoie la commande par le câble USB au port série de l'interface DAPLink de la carte (STM32F103), nommé /dev/ttyACM0, COM3 ou /dev/cu.usbmodem selon le système, qui la transmet à MicroPython sur le STM32WB55 ; la réponse revient par le même chemin. Un seul programme à la fois peut ouvrir le port série : mpremote, Thonny, l'éditeur STeaMi Python ou un moniteur série](/img/diagrams/mpremote-liaison.svg)](pathname:///img/diagrams/mpremote-liaison.svg)

La carte branchée en USB présente à l'ordinateur un **port série**, fourni par son interface DAPLink (voir [Interface USB](../../../reference/daplink/index.md)). MicroPython y attend des commandes : c'est la même console que celle de l'éditeur STeaMi Python ou de Thonny. mpremote ouvre ce port, envoie la commande, affiche la réponse, puis referme le port.

Le port n'accepte qu'un programme à la fois. Avant d'utiliser mpremote, fermer Thonny, cliquer sur **Déconnecter** dans STeaMi Python ou dans le wiki, et fermer tout moniteur série.

## Ce que mpremote fait au programme de la carte

[![Ce que mpremote fait au programme de la carte : main.py tourne, lancé à la mise sous tension ; à la première commande, mpremote l'interrompt comme Ctrl-C, et la carte garde ses variables et ses modules, que soft-reset efface ; il exécute ses commandes sans relancer main.py ; à la fin, la carte attend dans la console, sans programme. Le bouton Reset ou mpremote reset relancent main.py. mpremote repl, seul, n'interrompt rien : il affiche ce que le programme écrit](/img/diagrams/mpremote-connexion.svg)](pathname:///img/diagrams/mpremote-connexion.svg)

Avant sa première commande, mpremote **interrompt le programme** qui tourne sur la carte, son `main.py` par exemple. **La mémoire n'est pas effacée** : les variables et les modules importés restent d'une commande à l'autre. Pour repartir de zéro, commencer la commande par `soft-reset`, qui redémarre MicroPython à chaud sans relancer `main.py` (voir [Repartir d'un état propre](./commandes.md#repartir-dun-état-propre)). Quand mpremote a fini, la carte reste dans sa console, sans programme : appuyer sur **Reset**, ou lancer `mpremote reset`, pour que `main.py` reparte.

`mpremote repl` fait exception : il ouvre la console sans rien interrompre, et affiche ce que le programme en cours écrit avec `print()`.

## Voir aussi

- [Les commandes](./commandes.md) : ce que chacune laisse sur la carte
- [Dépannage](./depannage.md) : carte occupée, programme qui ne rend pas la main
