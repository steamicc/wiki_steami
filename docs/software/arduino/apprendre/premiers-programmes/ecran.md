---
title: Afficher la température à l'écran
sidebar_position: 4
description: "Une mesure sur l'écran rond."
---

import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore activites projets -->

# Afficher la température à l'écran

Chaque seconde, ce croquis efface l'écran, dessine le titre « Bonjour » en haut et la température au centre, avec une décimale, puis l'écrit dans le moniteur série. Poser un doigt sur le capteur : la valeur monte.

Le croquis utilise la [bibliothèque STeaMi](/docs/software/arduino/demarrer/installation) : `SteamiScreen` dessine sur l'écran rond, `SteamiTemperature` lit le capteur de température. Sans l'effacement, les chiffres se superposeraient d'un tour à l'autre.

```cpp file=.external/arduino-steami-sample/examples/carte/premier-programme/premier-programme.ino

```

<EssayerExemple id="carte/premier-programme" source="sample" />

Sur une V1c, l'écran montre « Bonjour » en haut et la température au centre :

![Écran rond de 240 pixels d'une V1c : Bonjour en haut, 26.4 °C au centre](/img/software/blocs/premier-programme-v1c.webp)

Le moniteur série, à 115200 bauds, écrit une ligne par seconde, avec deux décimales :

```text
25.23
25.23
25.22
```
