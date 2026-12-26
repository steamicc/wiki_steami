---
title: Mesurer la lumière et la couleur
sidebar_position: 1
description: 'La lumière ambiante et ses parts de rouge, de vert et de bleu.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Mesurer la lumière et la couleur

![Une lampe éclaire un personnage ; un autre examine à la loupe un carré rouge, un vert et un bleu](/img/software/explorer/lumiere-mesurer-banniere.webp)

Ce croquis écrit dans le moniteur série, deux fois par seconde, la lumière reçue par le capteur et ses parts de rouge, de vert et de bleu. Il demande une V1a ou une V1b.

```cpp file=.external/arduino-steami-sample/examples/lumiere/couleur/couleur.ino

```

<EssayerExemple id="lumiere/couleur" source="sample" />

## Essayer

[![Capteur découvert : grands nombres ; main au-dessus : tous les nombres baissent ; objet rouge tout près : la part de rouge domine](/img/diagrams/lumiere-mesurer.svg)](pathname:///img/diagrams/lumiere-mesurer.svg)

1. Le capteur est sur la face avant, au-dessus de l'écran, à droite. Le laisser découvert : le moniteur série écrit `Lumière :`, puis `rouge=`, `vert=` et `bleu=`, chacun suivi d'un nombre.
2. Approcher la main au-dessus du capteur : tous les nombres baissent.
3. Diriger une lampe vers le capteur : tous les nombres montent.
4. Tenir un objet rouge tout près du capteur, en laissant passer la lumière : la part de rouge dépasse en général les deux autres. Recommencer avec un objet vert, puis bleu.

## Comment ça marche

`SteamiLight` et `SteamiColor` donnent des nombres bruts du capteur, sans unité, qui augmentent avec la lumière ; pas de lux ni de couleur prête à afficher. `couleur.read(rouge, vert, bleu)` remplit les trois composantes et renvoie `false` si la mesure manque ; `red()`, `green()` et `blue()` en lisent une seule.

Sur une V1c, le croquis affiche le message `E20` (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)) et des mesures à 0.
