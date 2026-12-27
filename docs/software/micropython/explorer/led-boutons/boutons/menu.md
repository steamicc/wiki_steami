---
title: Naviguer dans un menu
sidebar_position: 5
description: 'Choisir une ligne au D-PAD et la valider.'
---

<!-- cspell:ignore activites projets -->

# Naviguer dans un menu

![Un personnage montre une ligne éclairée sur un grand menu ; un autre note la commande](/img/software/explorer/boutons-menu-banniere.webp)

Un menu à l'écran se commande avec le D-PAD. L'écran affiche le titre `MENU`, une liste de trois entrées, `Batterie`, `Pression` et `Humidité`, et en bas `D:OK` et `G:Retour`. L'entrée choisie est précédée de `>` sur une bande sombre. Les valeurs, 4.01 V, 1013 hPa et 48.6 %, sont **écrites dans le programme** : ce ne sont pas des mesures.

```python file=.external/micropython-steami-sample/examples/mcp23009e/menu-navigation/main.py

```

**Dossier** : <LienSample id="mcp23009e/menu-navigation" />.

## Essayer

[![Bas et haut passent de Batterie à Pression et inversement, droite ouvre Pression et montre 1013 hPa, gauche revient au menu](/img/diagrams/commandes-menu.svg)](pathname:///img/diagrams/commandes-menu.svg)

1. Lancer le programme : `Batterie` est choisie.
2. Appuyer sur la flèche du bas, puis la relâcher : le choix passe à `Pression` au relâchement.
3. Appuyer deux fois sur la flèche du haut : le choix revient à `Batterie`, puis passe à `Humidité`. Le menu tourne en rond.
4. Appuyer sur la flèche de droite : l'entrée s'ouvre, avec son nom en titre, `48.6` en grand, son unité, `%`, et `G:Retour` en bas. Haut, bas et droite ne font alors plus rien.
5. Appuyer sur la flèche de gauche : le menu revient, sur la même entrée.

## Comment ça marche

La console n'écrit que la ligne de la bibliothèque qui donne la release de la carte, `[STeaMi] Board …`, sauf si le D-PAD ne répond pas : elle écrit alors `D-PAD absent :` suivi de la raison, et le programme s'arrête. À l'arrêt, l'écran garde la dernière image.

L'écran passe par la classe `Screen` de la couche `steami`, qui choisit l'écran de la carte et lui donne les mêmes widgets sur toutes les releases (voir [Mettre en page avec Screen](/docs/software/micropython/explorer/ecran/widgets#mettre-en-page-avec-screen)). La méthode `begin()` de l'écran est appelée dès le début du programme, avant `Buttons` : l'image de l'écran demande un grand bloc de mémoire, plus facile à trouver avant les autres créations. Chaque dessin efface l'image (`clear()`), place le titre (`title()`), la liste (`menu()`, avec le rang de l'entrée choisie) ou la valeur (`value()`), le bas de l'écran (`subtitle()`), puis envoie l'image à l'écran avec `show()` : `dessiner_menu()` dessine le menu, `dessiner_detail()` une entrée.

Les boutons se lisent avec `attendre_bouton()`, qui attend que les flèches soient relâchées, puis qu'une flèche soit enfoncée (`boutons.is_pressed()`, lue toutes les 20 ms) et relâchée, et renvoie son nom : un bouton compte une fois par appui, et si deux boutons sont enfoncés ensemble, le premier de `NOMS` (haut, bas, gauche, droite) l'emporte. La variable `dans_le_detail` dit quel écran est affiché : dans le menu, gauche ne fait rien ; dans une entrée, seul gauche agit.
