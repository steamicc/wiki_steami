---
title: 'Exemple buttons.py : boutons'
sidebar_position: 1
sidebar_label: 'Boutons'
description: 'Exemple buttons.py de la couche steami de MicroPython : écrire chaque appui et chaque relâchement des sept boutons de la carte.'
---

<!-- cspell:ignore celsius colour dbfs isnan pullup -->

# Exemple buttons.py : boutons

Exemple `buttons.py` de la couche `steami` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami/examples)).

**Objectif** : écrire dans la console chaque appui et chaque relâchement des sept boutons, avec le nombre d'appuis comptés.

## Ce qu'on observe

La console écrit `Buttons ready.`, puis une ligne à chaque appui et à chaque relâchement des sept boutons. Un appui écrit le nombre d'appuis vus depuis le tour précédent de la boucle et le total depuis le lancement, par exemple `A pressed (+1, total 1)` ; un relâchement écrit `A released`. Un bouton maintenu n'écrit qu'une ligne `pressed`, puis `released` quand on le lâche. Un bouton déjà enfoncé au démarrage ne compte pas comme un appui. Le bouton Reset ne fait pas partie des sept : il redémarre la carte.

[![Appuyer sur le bouton A écrit A pressed (+1, total 1) ; le relâcher écrit A released. La flèche du haut du D-PAD écrit UP pressed (+1, total 1).](/img/diagrams/exemple-boutons.svg)](pathname:///img/diagrams/exemple-boutons.svg)

## Le programme

```python file=.external/micropython-steami-lib/lib/steami/examples/buttons.py

```

## Comment ça marche

`Buttons` lit A, B et MENU directement sur des broches du microcontrôleur, et les quatre flèches du D-PAD (`UP`, `DOWN`, `LEFT`, `RIGHT`) par l'extenseur MCP23009E, sur le bus I²C interne (voir [Boutons et buzzer](/docs/hardware/main-components/buttons-audio)). Le câblage est le même sur les trois releases. Les boutons se nomment par un texte : `"A"`, `"B"`, `"MENU"`, `"UP"`…

- `get_presses(name)` renvoie le nombre d'appuis faits depuis son appel précédent pour ce bouton, puis repart de 0. Elle compte chaque appui, jusqu'à 255 : c'est pourquoi l'exemple s'en sert pour les appuis.
- `was_released(name)` ne renvoie `True` qu'une fois par relâchement : la classe retient le relâchement, et l'appel le « consomme ». C'est un drapeau : plusieurs relâchements faits entre deux appels n'en donnent qu'un. `was_pressed(name)` fait de même pour l'appui.

Un appui bref fait entre deux appels n'est pas perdu : A, B et MENU sont suivis par une interruption, le D-PAD par le registre de capture de l'extenseur (voir [Les appuis brefs entre deux appels](/docs/software/micropython/explorer/led-boutons/boutons/appuis-brefs)). Ici, la boucle lit tous les boutons puis n'attend que 5 ms : chaque ligne s'écrit juste après l'appui ou le relâchement. Avec une boucle plus lente, `get_presses()` compte encore chaque tape de A, B et MENU ; sur le D-PAD, deux tapes faites entre deux appels ne comptent que pour une, car l'extenseur ne garde que le premier changement (voir [Compter les tapes](/docs/software/micropython/explorer/led-boutons/boutons/compter)). Un contact mécanique rebondit : la classe prend un changement d'état tout de suite, puis ignore les suivants pendant 20 ms, si bien qu'un appui ne compte qu'une fois.

Si l'extenseur ne répond pas, la console écrit `[STeaMi] Buttons: the MCP23009E D-PAD expander (I2C 0x20) did not answer. The A, B and MENU buttons still work. (E10)`, puis `D-pad unavailable: no answer` : A, B et MENU marchent quand même, et les flèches restent relâchées.

Le détail de la classe est dans [Boutons](../../../../explorer/led-boutons/boutons/index.md).

## En Arduino

Le même exemple s'appelle [Buttons](../../../../../arduino/reference/exemples/steami-board/entrees-sorties/boutons.md) dans la bibliothèque Arduino : `SteamiButtons` à la place de `Buttons`. Il n'écrit pas de compte d'appuis.
