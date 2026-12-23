---
title: La fenêtre de Thonny
sidebar_label: La fenêtre
sidebar_position: 3
description: Les zones de la fenêtre de Thonny réglé sur MicroPython, et ce que font sur la carte STeaMi les commandes du menu Exécuter.
---

<!-- cspell:ignore Grapheur -->

# La fenêtre de Thonny

![La fenêtre de Thonny connectée à la carte : à gauche le panneau Fichiers, avec en haut le dossier de l'ordinateur et en bas l'appareil MicroPython, /flash, qui contient lib et boot.py ; au centre l'éditeur avec bonjour.py ; en bas la console, qui affiche la version de MicroPython et l'invite ; en bas à droite, la barre d'état MicroPython (générique) et le port de la carte](/img/software/thonny/fenetre.webp)

| Zone                           | Rôle                                                                                                      |
| ------------------------------ | --------------------------------------------------------------------------------------------------------- |
| barre d'outils                 | nouveau, ouvrir, enregistrer ; **Exécuter le script courant** (F5) ; **Arrêter/redémarrer** (Ctrl+F2)     |
| éditeur (au centre)            | le code, un onglet par fichier ; un fichier de la carte porte son nom entre crochets, `[ main.py ]`       |
| **Console** (en bas)           | la console MicroPython de la carte : ce que le programme affiche, et des instructions à taper après `>>>` |
| **Fichiers** (à gauche)        | en haut les fichiers de l'ordinateur, en bas ceux de la carte (**appareil MicroPython**)                  |
| barre d'état (en bas à droite) | l'interpréteur et le port utilisés ; un clic pour en changer                                              |

Le panneau **Fichiers** s'ouvre par **Affichage › Fichiers**. Le menu **Affichage** ouvre aussi le **Grapheur**, qui trace les nombres que le programme affiche (voir [Tracer une courbe](./premiers-pas.md#4-tracer-une-courbe)).

## Le menu Exécuter

Le menu **Exécuter** regroupe les commandes qui agissent sur la carte :

![Le menu Exécuter de Thonny : Configurer l'interpréteur, Exécuter le script courant (F5), des commandes de débogage grisées avec MicroPython, puis Arrêter/redémarrer l'interpréteur (Ctrl+F2), Interrompre l'exécution (Ctrl+C), Envoyer le symbole EOF / Redémarrer (Ctrl+D) et Déconnecter](/img/software/thonny/menu-executer.webp)

| Commande                            | Raccourci | Effet sur la carte                                                                             |
| ----------------------------------- | --------- | ---------------------------------------------------------------------------------------------- |
| Exécuter le script courant          | F5        | redémarre MicroPython, puis lance le code de l'éditeur, sans l'enregistrer sur la carte        |
| Arrêter/redémarrer l'interpréteur   | Ctrl+F2   | arrête le programme et redémarre MicroPython ; la console revient à `>>>`                      |
| Interrompre l'exécution             | Ctrl+C    | arrête le programme, comme Ctrl-C dans une console ; les variables restent                     |
| Envoyer le symbole EOF / Redémarrer | Ctrl+D    | à l'invite `>>>`, redémarre MicroPython, qui lance `boot.py` puis `main.py` comme au démarrage |
| Déconnecter                         |           | libère le port série, pour STeaMi Python, mpremote ou un autre outil                           |

Thonny ne propose pas son débogueur pas à pas avec MicroPython : les commandes **Déboguer** restent réservées au Python de l'ordinateur.

## Voir aussi

- [Premiers pas](./premiers-pas.md) : se servir de la fenêtre sur un premier programme
- [Fichiers et bibliothèques](./fichiers/index.md) : le panneau **Fichiers** en pratique
