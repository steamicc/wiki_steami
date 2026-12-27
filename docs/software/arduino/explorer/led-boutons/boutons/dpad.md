---
title: Réagir au D-PAD avec des fonctions
sidebar_position: 4
description: 'Une fonction appelée à chaque appui sur une flèche.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Réagir au D-PAD avec des fonctions

![Un personnage saute sur une grande croix directionnelle ; sa flèche droite s'allume et un autre court vers la droite](/img/software/explorer/boutons-dpad-banniere.webp)

Au lieu de demander sans cesse si une flèche est appuyée, un croquis peut donner une fonction à appeler à chaque appui : un callback. Celui-ci compte les appuis sur HAUT par un callback et par `wasPressed()`, et écrit les deux nombres.

`SteamiButtons` suit les quatre flèches avec `watchChanges()`, une méthode du pilote de l'extenseur MCP23009E : un suivi que les callbacks du croquis ne remplacent pas. Le croquis peut donc enregistrer ses propres callbacks sur une flèche, avec `interruptOnFalling()` (appui), `interruptOnRising()` (relâchement) ou `interruptOnChange()` (les deux) de l'extenseur partagé `Steami.mcp23009e()`, sans gêner `SteamiButtons`. Les numéros des flèches sont dans `SteamiMCP23009E_const.h` : `MCP23009_BTN_UP` (GP7), `MCP23009_BTN_DOWN` (GP5), `MCP23009_BTN_LEFT` (GP6) et `MCP23009_BTN_RIGHT` (GP4).

```cpp file=.external/arduino-steami-sample/examples/io/callbacks-dpad/callbacks-dpad.ino

```

<EssayerExemple id="io/callbacks-dpad" source="sample" />

## Essayer

[![Un seul appui sur la flèche du haut, avec un rebond du contact : le callback est appelé deux fois, la classe des boutons compte un appui](/img/diagrams/commandes-dpad.svg)](pathname:///img/diagrams/commandes-dpad.svg)

1. Lancer le croquis : le moniteur série écrit `Appuyer sur HAUT (flèche du D-PAD).`
2. Appuyer une fois sur la flèche du haut : le moniteur série écrit par exemple `HAUT : callback 1, wasPressed 1`.
3. Appuyer une dizaine de fois : les deux nombres montent. Si le contact rebondit, celui du callback prend de l'avance.
4. Appuyer sur une autre flèche : rien ne s'écrit.

## Comment ça marche

Le programme compte les appuis sur HAUT de deux façons : un callback enregistré avec `interruptOnFalling()` sur l'extenseur partagé `Steami.mcp23009e()`, après `boutons.begin()`, et `wasPressed()`. Il écrit les deux nombres à chaque changement. Le callback modifie un compteur `volatile`. Il ne crée pas son propre `SteamiMCP23009E` : l'extenseur partagé suffit.

Sans interruption vers le microcontrôleur, ces callbacks sont appelés pendant les appels de `SteamiButtons` (ou d'un `poll()` de l'extenseur) : la boucle du croquis doit continuer à lire les boutons.

Le callback voit les mêmes appuis que `wasPressed()`, mais sans anti-rebond : il est appelé à chaque passage à 0 que trouve une lecture de l'extenseur, et un rebond de la flèche peut l'appeler une fois de plus. Le nombre du callback peut donc dépasser celui de `SteamiButtons`. Pour compter les appuis, préférer `wasPressed()` ou `getPresses()`. `disableInterrupt()` retire seulement les callbacks du croquis : `SteamiButtons` continue à suivre la flèche. Après un `reset()` de l'extenseur, ou un `powerOn()` qui suit un `powerOff()`, l'appel suivant de `SteamiButtons` remet en place le suivi des flèches (tant que l'extenseur est éteint, elles sont lues relâchées).
