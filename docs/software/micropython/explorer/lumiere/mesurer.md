---
title: Mesurer la lumière et la couleur
sidebar_position: 1
description: 'La lumière ambiante et ses parts de rouge, de vert et de bleu.'
---

<!-- cspell:ignore activites projets -->

# Mesurer la lumière et la couleur

![Une lampe éclaire un personnage ; un autre examine à la loupe un carré rouge, un vert et un bleu](/img/software/explorer/lumiere-mesurer-banniere.webp)

Ce programme écrit dans la console, deux fois par seconde, la lumière reçue par le capteur et ses parts de rouge, de vert et de bleu. Il demande une V1a ou une V1b.

```python file=.external/micropython-steami-sample/examples/lumiere/couleur/main.py

```

**Dossier** : <LienSample id="lumiere/couleur" />.

## Essayer

[![Capteur découvert : grands nombres ; main au-dessus : tous les nombres baissent ; objet rouge tout près : la part de rouge domine](/img/diagrams/lumiere-mesurer.svg)](pathname:///img/diagrams/lumiere-mesurer.svg)

1. Le capteur est sur la face avant, au-dessus de l'écran, à droite. Le laisser découvert : la console écrit `lumière`, `rouge`, `vert` et `bleu`, chacun suivi d'un nombre.
2. Approcher la main au-dessus du capteur : tous les nombres baissent.
3. Diriger une lampe vers le capteur : tous les nombres montent.
4. Tenir un objet rouge tout près du capteur, en laissant passer la lumière : la part de rouge dépasse en général les deux autres. Recommencer avec un objet vert, puis bleu.

## Comment ça marche

`Light` et `Color` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux. `couleur.read()` renvoie les trois composantes `(rouge, vert, bleu)`, et `red()`, `green()`, `blue()` en lisent une seule. `couleur.rgb()` donne la teinte, la plus forte composante ramenée à 255, prête à passer comme couleur à l'écran.

Sur une V1c, le programme affiche le message `E20`, puis `Pas de capteur de lumière : not on this board`, et se termine.
