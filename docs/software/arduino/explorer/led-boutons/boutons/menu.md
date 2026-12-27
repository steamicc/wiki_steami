---
title: Naviguer dans un menu
sidebar_position: 5
description: 'Choisir une ligne au D-PAD et la valider.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Naviguer dans un menu

![Un personnage montre une ligne éclairée sur un grand menu ; un autre note la commande](/img/software/explorer/boutons-menu-banniere.webp)

Un menu à l'écran se commande avec le D-PAD. L'écran affiche le titre `MENU`, une liste de trois entrées, `Batterie`, `Pression` et `Humidité`, et en bas `D:OK` et `G:Retour`, sur deux lignes. L'entrée choisie s'écrit en blanc, précédée de `>`, sur une barre gris foncé ; les autres sont en gris. Les valeurs, 4.01 V, 1013 hPa et 48.6 %, sont **écrites dans le programme** : ce ne sont pas des mesures. Sur une V1a ou une V1b, le même menu s'affiche en niveaux de gris sur l'écran de 128 pixels. Le moniteur série ne reçoit que les messages d'erreur de l'écran, s'il en a.

```cpp file=.external/arduino-steami-sample/examples/mcp23009e/menu-navigation/menu-navigation.ino

```

<EssayerExemple id="mcp23009e/menu-navigation" source="sample" />

## Essayer

[![Bas et haut passent de Batterie à Pression et inversement, droite ouvre Pression et montre 1013 hPa, gauche revient au menu](/img/diagrams/commandes-menu.svg)](pathname:///img/diagrams/commandes-menu.svg)

1. Lancer le croquis : `Batterie` est choisie.
2. Appuyer sur la flèche du bas, puis la relâcher : le choix passe à `Pression` au relâchement.
3. Appuyer deux fois sur la flèche du haut : le choix revient à `Batterie`, puis passe à `Humidité`. Le menu tourne en rond.
4. Appuyer sur la flèche de droite : l'entrée s'ouvre, avec son nom en titre, `48.6` en grand, son unité, `%`, et `G:Retour` en bas. Haut, bas et droite ne font alors plus rien.
5. Appuyer sur la flèche de gauche : le menu revient, sur la même entrée.

## Comment ça marche

L'écran passe par la classe `SteamiScreen`, qui choisit l'écran de la carte selon sa release : l'OLED SSD1327 sur une V1a ou une V1b, l'écran rond GC9A01 sur une V1c (voir [Mettre en page avec SteamiScreen](/docs/software/arduino/explorer/ecran/widgets#mettre-en-page-avec-steamiscreen)). `screen.begin()` vient juste après `Serial.begin()` dans `setup()` : sur la V1c, l'image de l'écran occupe un seul bloc de 115 200 octets, plus facile à trouver tant que la mémoire est encore libre. Chaque dessin efface l'image (`clear()`), place le titre (`title()`), la liste (`menu()`, avec le rang de l'entrée choisie) ou la valeur (`value()`), le bas de l'écran (`subtitle()`), puis envoie l'image à l'écran avec `show()`. Les valeurs sont des textes : `value()` les écrit telles quelles, `4.01` et non `4.0`, qu'aurait donné un `float`, écrit avec un seul chiffre après le point.

Le croquis lit les flèches avec le pilote de l'extenseur, dans sa fonction `wait_for_button()` (voir [BinaryCounter](/docs/software/arduino/reference/exemples/mcp23009e#binarycounter)), puis `strcmp()` compare leur nom avec `"HAUT"`, `"BAS"`, `"DROITE"` ou `"GAUCHE"`. La variable `inDetail` dit quel écran est affiché : dans le menu, gauche ne fait rien ; dans une entrée, seul gauche agit. Le programme ramène lui-même le rang dans la liste : `(selectedIndex - 1 + ITEM_COUNT) % ITEM_COUNT` passe de la première entrée à la dernière, l'ajout de `ITEM_COUNT` évitant un reste négatif. Le rang que renvoie `menu()` n'est donc pas utilisé. L'exemple [ScreenMenu](/docs/software/arduino/reference/exemples/steami-board/ecran/menu) dessine un menu semblable, mais lit les boutons avec la classe `SteamiButtons` au lieu du pilote.

Le programme MicroPython de la page [Naviguer dans un menu](/docs/software/micropython/explorer/led-boutons/boutons/menu) affiche le même menu et les mêmes valeurs.
