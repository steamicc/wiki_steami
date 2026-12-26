---
title: Compter des claquements
sidebar_position: 2
description: 'Compter les claquements de mains avec le microphone de la carte.'
---

<!-- cspell:ignore clapdetector -->

# Compter des claquements

![Un personnage claque des mains ; un autre compte en faisant glisser les boules d'un boulier](/img/software/explorer/microphone-claquements-banniere.webp)

Ce programme compte les claquements de mains. À chaque claquement, il écrit une ligne dans la console, par exemple `Claquement 3`.

**Matériel** : la carte seule.

```python file=.external/micropython-steami-sample/examples/microphone/claquements/main.py

```

**Dossier** : <LienSample id="microphone/claquements" />.

## Essayer

[![Courbe du niveau sonore avec un seuil à 70 dB : deux pics brefs comptent pour les claquements 1 et 2, et un bruit qui dure au-dessus du seuil compte une seule fois, claquement 3](/img/diagrams/son-claquements.svg)](pathname:///img/diagrams/son-claquements.svg)

1. Lancer le programme et faire silence : la console n'écrit rien.
2. Taper une fois dans les mains : la console écrit `Claquement 1`. Taper encore : `Claquement 2`.
3. Faire un bruit fort qui dure, par exemple un long « aaa » près de la carte : tant que le son reste au-dessus du seuil, une seule ligne s'ajoute.
4. S'éloigner peu à peu en tapant dans les mains : le son arrive plus faible à la carte, et peut finir par ne plus compter.

## Comment ça marche

Un claquement est un bruit bref et fort. Le programme mesure donc le son sur une fenêtre très courte, 20 ms, avec `set_window(20)` (voir [La fenêtre](/docs/software/micropython/explorer/son/microphone/reglages#la-fenêtre)). `is_loud()` répond vrai quand le niveau dépasse 70 dB SPL.

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `is_loud(80)`. L'exemple [`clap_detector.py`](/docs/software/micropython/reference/exemples/imp34dt05#clapdetector) du pilote compte aussi les claquements, et allume ou éteint la LED bleue.

**En faire un projet** : [Interrupteur à claquement](/docs/software/micropython/projets/objets/clap-led).
