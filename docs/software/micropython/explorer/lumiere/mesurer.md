---
title: Mesurer la lumière et la couleur
sidebar_position: 1
description: 'La lumière ambiante et ses parts de rouge, de vert et de bleu.'
---

<!-- cspell:ignore activites projets -->

# Mesurer la lumière et la couleur

Ce programme écrit dans la console, deux fois par seconde, la lumière reçue par le capteur et ses parts de rouge, de vert et de bleu. Il demande une V1a ou une V1b.

```python file=.external/micropython-steami-sample/examples/lumiere/couleur/main.py

```

**Dossier** : <LienSample id="lumiere/couleur" />.

`Light` et `Color` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux. `couleur.read()` renvoie les trois composantes `(rouge, vert, bleu)`, et `red()`, `green()`, `blue()` en lisent une seule. `couleur.rgb()` donne la teinte, la plus forte composante ramenée à 255, prête à passer comme couleur à l'écran.

Sur une V1c, le programme affiche le message `E20`, puis `Pas de capteur de lumière : not on this board`, et se termine.
