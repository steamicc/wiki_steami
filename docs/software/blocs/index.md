---
title: Blocs (Vittascience)
sidebar_position: 6
description: Programmer la carte STeaMi en assemblant des blocs dans le navigateur, avec vittascience.steami.cc.
---

# Blocs (Vittascience)

[vittascience.steami.cc](https://vittascience.steami.cc/steami/) est une version du site Vittascience préparée pour la carte STeaMi. Un programme s'y écrit en assemblant des blocs, sans rien installer : le navigateur envoie le programme à la carte par le câble USB.

Chaque bloc correspond à une ou deux lignes de MicroPython. Le programme envoyé à la carte est ce code, écrit avec la bibliothèque `steami` décrite dans la section [MicroPython](../micropython/). Le sélecteur en haut des pages mène à la même page en MicroPython ou en Arduino : la page en blocs montre les blocs, la page MicroPython le code qu'ils produisent.

![Un programme en blocs : répéter indéfiniment effacer l'écran, dessiner le titre Bonjour, dessiner la température arrondie en °C, actualiser l'écran, écrire la température dans la console et attendre une seconde](/img/software/blocs/premier-programme.png)

## Par où commencer

Les étapes suivent l'ordre du menu, le même qu'en [MicroPython](../micropython/) et en [Arduino](../arduino/).

1. [**Installation**](./installation) : le site installe lui-même MicroPython sur la carte au premier téléversement, puis le met à jour.
2. [**Premier essai pas à pas**](./premier-essai) : assembler un premier programme, le téléverser et lire la console.
3. [**Premiers programmes**](./premiers-programmes) : faire clignoter la LED RGB, lire les boutons et jouer un son.
4. [**Utiliser Vittascience**](./outils/) : le tour de l'interface en captures annotées, puis l'éditeur de blocs, les modes, le simulateur, la console, le graphique, le son, les fichiers et le téléversement.
5. [**Reconnaître la carte**](./carte) : savoir si le programme tourne sur une V1a, une V1b ou une V1c, et quels capteurs elle porte.
6. [**Capteurs**](./capteurs/) : une page par fonction (mouvement, boussole, distance, température, humidité et pression, lumière, batterie, microphone).
7. [**Écran**](./ecran) : formes, texte et widgets (titre, valeur, barre, jauge, graphe, menu, boussole, montre, visages).
8. [**Entrées et sorties**](./io) : boutons, LED, buzzer, pads et broches du connecteur.
9. [**Communication**](./communication) : console, graphique, son sur l'ordinateur et Bluetooth.
10. [**Stockage**](./stockage) : le fichier du disque USB, à ouvrir sur l'ordinateur.

Pour aller plus loin :

- [**Comment fonctionne Vittascience**](./outils/fonctionnement) : des blocs au MicroPython, du câble USB à `main.py`.
- [**Des blocs au code**](./avance) : lire le MicroPython produit par les blocs et passer au code.

## Ce qu'il faut

- Un navigateur Chrome ou Edge, sur ordinateur. Firefox et Safari n'ont pas les fonctions WebUSB et Web Serial dont le site a besoin pour parler à la carte.
- Une carte STeaMi et un câble USB qui transporte les données (certains câbles ne font que charger).

## Les catégories de blocs

La boîte à outils, à gauche de l'espace de travail, range les blocs par catégorie. Les blocs propres à la carte sont dans les sous-catégories **STeaMi** :

| Catégorie       | Ce qu'on y trouve                                                | Page                                                        |
| --------------- | ---------------------------------------------------------------- | ----------------------------------------------------------- |
| Affichage       | écran rond (formes, texte, widgets) et LED de la carte           | [Écran](./ecran), [Entrées et sorties](./io#leds)           |
| Entrées/Sorties | boutons, buzzer, pads, version de la carte, temps, broches       | [Entrées et sorties](./io), [Reconnaître la carte](./carte) |
| Communication   | console, graphique, son sur l'ordinateur, Bluetooth, fichier USB | [Communication](./communication), [Stockage](./stockage)    |
| Capteurs        | les capteurs de la carte, puis des modules Grove à brancher      | [Capteurs](./capteurs/)                                     |
| Actionneurs     | servomoteurs et relais à brancher                                | [Entrées et sorties](./io#broches-du-connecteur-edge)       |

Les catégories suivantes (Logique, Boucles, Math, Texte, Variables, Listes, Fonctions, Exceptions) sont celles de Python : conditions, répétitions, calculs.

## Voir aussi

- La même page [en MicroPython](../micropython/) et [en Arduino](../arduino/).
- [Tester sur Vittascience](../micropython/outils/vittascience#tester-sur-vittascience) : le bouton des pages MicroPython qui ouvre leur programme sur ce site, traduit en blocs.
