---
title: 'Exemple ScreenMenu : menu'
sidebar_position: 9
sidebar_label: 'Menu'
description: "Exemple ScreenMenu de la bibliothèque STeaMi : déplacer la sélection d'une liste avec le D-PAD."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenMenu : menu

Exemple **ScreenMenu** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : afficher une liste de six éléments dont le D-PAD déplace la sélection.

## Ce qu'on observe

`Menu` en haut, puis six éléments centrés, un par ligne, en gris : `Temperature`, `Humidity`, `Distance`, `Light`, `Battery` et `Proximity`. L'élément sélectionné s'écrit en blanc, précédé de `>`, sur une barre gris foncé dont les deux bouts suivent le cercle de l'écran. Au démarrage, c'est `Temperature`. Le bouton DOWN du D-PAD descend la barre d'un élément, UP la remonte. La liste boucle : DOWN sur `Proximity` revient à `Temperature`, UP sur `Temperature` passe à `Proximity`. D'après le code de la bibliothèque, un appui bref suffit : fait pendant le dessin d'une image, il est retrouvé à la lecture suivante, par le registre de capture de l'extenseur. En revanche, deux appuis sur les flèches pendant une image, même sur deux flèches différentes, n'en donnent qu'un : l'extenseur ne garde que le premier changement, et la barre ne bouge que d'un élément, dans le sens de la première flèche (voir [Les appuis brefs entre deux appels](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)).

Aucun bouton ne valide le choix : l'exemple montre seulement le déplacement de la sélection. Sur une V1a ou une V1b, l'écran de 128 pixels n'affiche que cinq lignes, en niveaux de gris : la liste défile d'une ligne pour garder l'élément sélectionné visible : `Proximity` y prend la place de `Temperature`.

La console ne reçoit que les lignes de la bibliothèque. Si l'extenseur du D-PAD ne répond pas, elle reçoit `[STeaMi] SteamiButtons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)` : UP et DOWN se lisent comme relâchés, et le menu reste sur son premier élément.

![Écran rond d'une V1c pendant l'exemple ScreenMenu : Menu en haut, puis Temperature sélectionné en blanc sur une barre gris foncé, précédé d'un chevron, et en dessous Humidity, Distance, Light, Battery et Proximity en gris](/img/software/arduino/steami-board-screen-menu.webp)

![Le même menu, Distance sélectionné, au milieu de la liste](/img/software/arduino/steami-board-screen-menu-distance.webp)

![Le même menu, Proximity sélectionné, en bas de la liste : la barre, plus courte, suit le cercle de l'écran](/img/software/arduino/steami-board-screen-menu-proximity.webp)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenMenu/ScreenMenu.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenMenu" />

## Comment ça marche

Le widget est décrit dans [Menu](../../../../explorer/ecran/widgets/menu.md). `ITEMS` est un tableau de textes, déclaré `const char* const`, et `selected` l'indice de l'élément sélectionné, de 0 à 5. UP et DOWN ne font que diminuer ou augmenter `selected`, sans tester les bornes : c'est `menu()` qui le ramène dans la liste.

- `menu(ITEMS, selected)` dessine la liste et renvoie l'indice ramené dans la liste : `-1` devient 5, le dernier élément, et 6 devient 0, le premier. D'où `selected = screen.menu(ITEMS, selected);`, qui range l'indice corrigé dans `selected`. `menu()` connaît le nombre d'éléments par la taille du tableau.
- Garder l'indice dans un `int`. Avec un indice `unsigned`, `long` ou `size_t`, le compilateur choisit l'autre forme de `menu()`, `menu(tableau, n, indice)`, qui prend le nombre d'éléments en deuxième argument : le programme compile, mais le menu se trompe.
- Un troisième argument facultatif change la couleur de l'élément sélectionné, blanc (`STEAMI_WHITE`) par défaut. Un élément trop large pour l'écran est coupé.

Pour faire de cette liste un vrai menu, tester `selected` dans le programme quand un autre bouton, par exemple A, est appuyé, et afficher alors la page de l'élément choisi.

## En MicroPython

Le même exemple s'appelle [Menu](../../../../../micropython/reference/exemples/steami-board/ecran/menu.md) en MicroPython.
