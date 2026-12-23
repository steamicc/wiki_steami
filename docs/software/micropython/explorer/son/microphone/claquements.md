---
title: Compter des claquements
sidebar_position: 2
description: 'Compter les claquements de mains avec le microphone de la carte.'
---

<!-- cspell:ignore clapdetector -->

# Compter des claquements

Ce programme compte les claquements de mains. À chaque claquement, il écrit une ligne dans la console, par exemple `Claquement 3`.

**Matériel** : la carte seule.

```python file=.external/micropython-steami-sample/examples/microphone/claquements/main.py

```

**Comment ça marche** : un claquement est un bruit bref et fort. Le programme mesure donc le son sur une fenêtre très courte, 20 ms, avec `set_window(20)` (voir [La fenêtre](/docs/software/micropython/explorer/son/microphone/reglages#la-fenêtre)). `is_loud()` répond vrai quand le niveau dépasse 70 dB SPL.

**Dossier** : <LienSample id="microphone/claquements" />.

Un son compte une seule fois, au moment où le niveau passe au-dessus du seuil. Si la pièce est bruyante, ou si chaque claquement compte double, monter le seuil : `is_loud(80)`. L'exemple [`clap_detector.py`](/docs/software/micropython/reference/exemples/imp34dt05#clapdetector) du pilote compte aussi les claquements, et allume ou éteint la LED bleue.

**En faire un projet** : [Interrupteur à claquement](/docs/software/micropython/projets/objets/clap-led).
