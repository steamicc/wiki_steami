---
title: Snake
sidebar_position: 11
description: 'Le serpent grandit dans un écran rond, sans coins où se cacher.'
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore activites projets -->

# Snake

Le serpent avance sur une grille de 32 × 32 cases, limitée au disque de l'écran rond. Il mange les pommes rouges et grandit ; il perd s'il touche son corps ou le bord du cercle.

**Matériel** : une carte, V1a, V1b ou V1c. Une case fait 4 pixels sur l'écran de 128 pixels et 7 sur celui de 240 pixels.

**Ce qu'on observe** : MENU démarre la partie et la relance après la partie perdue. A fait tourner le serpent à droite, B à gauche, une fois par appui.

Comme dans le programme MicroPython : le serpent peut entrer dans la case que sa queue quitte au même moment, la première pomme n'apparaît jamais sous la tête et la partie s'arrête si le serpent remplit le cercle. Le hasard part de `micros()` au premier appui sur MENU, pour ne pas rejouer toujours la même partie.

**En MicroPython** : [Snake](/docs/software/micropython/projets/jeux/snake).

**À l'écran**, quelques secondes après le lancement, carte seule :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : SERPENT ROND au centre, puis MENU : jouer et A/B : tourner](/img/software/arduino/activites/snake-v1c.webp)

</Release>
</ReleaseTabs>

```cpp file=.external/arduino-steami-sample/examples/activites/snake/snake.ino

```

<EssayerExemple id="activites/snake" source="sample" />

**Pour comprendre** : [Boutons et D-PAD](/docs/software/arduino/explorer/led-boutons/boutons).
