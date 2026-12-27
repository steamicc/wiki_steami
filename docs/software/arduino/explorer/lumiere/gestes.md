---
title: Détecter les gestes
sidebar_position: 2
description: 'Une main qui passe à gauche, à droite, en haut ou en bas.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Détecter les gestes

![Une main ouverte, entourée de quatre flèches, entre deux personnages qui la regardent](/img/software/explorer/lumiere-gestes-banniere.webp)

Ce croquis écrit dans le moniteur série le sens de chaque geste de la main au-dessus du capteur, lu avec `SteamiGesture`. Il demande une V1a ou une V1b. Le décodage des gestes n'a pas encore été vérifié sur une carte.

```cpp file=.external/arduino-steami-sample/examples/lumiere/gestes/gestes.ino

```

<EssayerExemple id="lumiere/gestes" source="sample" />

## Essayer

[![Main qui passe au-dessus du capteur : vers la gauche, LEFT ; vers la droite, RIGHT ; vers le haut, UP ; vers le bas, DOWN](/img/diagrams/lumiere-gestes.svg)](pathname:///img/diagrams/lumiere-gestes.svg)

1. Tenir la carte écran vers soi, connecteur en bas. Le capteur est au-dessus de l'écran, à droite.
2. Passer la main au-dessus du capteur vers la gauche : le moniteur série écrit `LEFT`. Vers la droite : `RIGHT`.
3. Passer la main vers le haut de la carte : `UP`. Vers le connecteur : `DOWN`.
4. Retirer la main : le moniteur série n'écrit plus rien.

## Comment ça marche

`read()` renvoie `LEFT`, `RIGHT`, `UP`, `DOWN`, `NEAR`, `FAR` ou `NONE` (de la forme `SteamiGesture::LEFT`), et `SteamiGesture::name(direction)` son nom en texte. `read(200)` lit le geste en cours pendant 200 ms au plus. S'il n'y a pas de main au-dessus du capteur, `read()` renvoie `NONE` tout de suite, quel que soit le délai : il n'attend pas qu'un geste commence. On l'appelle donc à chaque tour de `loop()`, comme ce programme et l'exemple **Gesture** avec `read(200)`. Sans délai, `read()` ne lit que ce que le capteur a déjà enregistré et peut couper un geste en cours.

`SteamiGesture` met le capteur en détection de gestes : pendant qu'une main passe au-dessus, la lumière et la couleur ne sont plus mesurées, puis reprennent.

Sur une V1c, `begin()` affiche le message `E20` (voir [Les messages](/docs/software/arduino/explorer/avance/carte/messages)) et renvoie `false`, sans échange sur le bus I²C, et `read()` renvoie `NONE`. `SteamiLight` et `SteamiColor` se comportent de la même façon : `SteamiLight` renvoie alors `0`, et `SteamiColor` `false` et trois `0`. `Steami.has(SteamiFunction::LIGHT)` indique à l'avance si la carte possède la fonction (voir [les pilotes partagés](/docs/software/arduino/explorer/avance/carte/pilotes-partages)).
