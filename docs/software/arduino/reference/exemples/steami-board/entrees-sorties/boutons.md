---
title: 'Exemple Buttons : boutons'
sidebar_position: 1
sidebar_label: 'Boutons'
description: 'Exemple Buttons de la bibliothèque STeaMi pour Arduino : écrire chaque appui et chaque relâchement des sept boutons de la carte.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple Buttons : boutons

Exemple **Buttons** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : écrire dans la console chaque appui et chaque relâchement des sept boutons de la carte.

## Ce qu'on observe

La console écrit `Buttons ready.`, puis une ligne à chaque appui et à chaque relâchement des sept boutons : `A pressed`, `A released`, `UP pressed`… Un bouton maintenu n'écrit qu'une ligne `pressed`, puis `released` quand on le lâche. Un bouton déjà enfoncé au démarrage ne compte pas comme un appui : s'il est relâché ensuite, seule la ligne `released` s'écrit. Le bouton Reset ne fait pas partie des sept : il redémarre la carte.

[![Appuyer sur le bouton A écrit A pressed ; le relâcher écrit A released. La flèche du haut du D-PAD écrit UP pressed.](/img/diagrams/exemple-boutons-arduino.svg)](pathname:///img/diagrams/exemple-boutons-arduino.svg)

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Buttons/Buttons.ino

```

<EssayerExemple id="STEAMI_BOARD/Buttons" />

## Comment ça marche

`SteamiButtons` lit A, B et MENU directement sur des broches du microcontrôleur, et les quatre flèches du D-PAD (`UP`, `DOWN`, `LEFT`, `RIGHT`) par l'extenseur MCP23009E, sur le bus I²C interne (voir [Boutons et buzzer](/docs/hardware/main-components/buttons-audio)). Le câblage est le même sur les trois releases.

`wasPressed()` ne renvoie `true` qu'une fois par appui : la classe retient l'appui, et l'appel le « consomme ». `wasReleased()` fait de même pour le relâchement. Ce sont des drapeaux : plusieurs appuis faits entre deux appels n'en donnent qu'un. D'après le code de la bibliothèque, un appui bref fait entre deux appels n'est pas perdu : l'appel suivant le retrouve, par une interruption pour A, B et MENU, par le registre de capture de l'extenseur pour le D-PAD (voir [Les appuis brefs entre deux appels](/docs/software/arduino/explorer/led-boutons/boutons/appuis-brefs)). La boucle lit tous les boutons puis n'attend que 5 ms : chaque ligne s'écrit juste après l'appui ou le relâchement. Un contact mécanique rebondit : la classe prend un changement d'état tout de suite, puis ignore les suivants pendant 20 ms, si bien qu'un appui ne compte qu'une fois.

Si l'extenseur ne répond pas, la console écrit `D-PAD unavailable: no answer` après le message `E10` : A, B et MENU marchent quand même, et les flèches restent relâchées.

Le détail de la classe est dans [Boutons et D-PAD](../../../../explorer/led-boutons/boutons/index.md).

## En MicroPython

Le même exemple s'appelle [Buttons](../../../../../micropython/reference/exemples/steami-board/entrees-sorties/boutons.md) dans la couche `steami` de MicroPython : `Buttons` à la place de `SteamiButtons`. Il écrit en plus le nombre d'appuis, sous la forme `A pressed (+1, total 1)`.
