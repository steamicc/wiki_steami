---
title: 'Exemple ScreenScroll : texte défilant'
sidebar_position: 13
sidebar_label: 'Texte défilant'
description: "Exemple ScreenScroll de la bibliothèque STeaMi : faire défiler un texte sur l'écran rond, à deux vitesses et en deux couleurs."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Exemple ScreenScroll : texte défilant

Exemple **ScreenScroll** de la bibliothèque STeaMi (**Fichier → Exemples → STeaMi → STEAMI_BOARD**).

**Objectif** : faire défiler un texte sur l'écran rond, d'abord avec les réglages par défaut, puis plus vite et en vert.

## Ce qu'on observe

Un texte blanc traverse l'écran de droite à gauche, sur la ligne du milieu, comme avec `display.scroll()` de la micro:bit. Le premier, `Hello STeaMi, this text scrolls across the screen`, dure environ 25 secondes sur une V1c et 21 secondes sur une V1a ou une V1b. Après une pause d'une demi-seconde, `Faster, in green` passe plus vite et en vert, en 5 secondes environ sur une V1c et 4 sur une V1a ou une V1b. Puis `loop()` recommence. Sur une V1a ou une V1b, le vert devient un gris.

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi`, pour rester légères.

<ReleaseTabs>
<Release releases="v1a v1b">

<video src="/img/software/arduino/screen-scroll-v1b.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
<Release releases="v1c">

<video src="/img/software/arduino/screen-scroll-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
</ReleaseTabs>

## Le programme

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenScroll/ScreenScroll.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenScroll" />

## Comment ça marche

Le widget est décrit dans [Texte défilant](../../../../explorer/ecran/widgets/texte-defilant.md). `screen.begin()` vient en premier dans `setup()` : l'image de la V1c occupe 115 200 octets d'un seul bloc de mémoire, plus facile à obtenir tant que le tas est vide. `loop()` appelle `scroll()` deux fois, avec une pause de 500 ms entre les deux.

- `scroll(texte)` fait défiler une ligne de la droite vers la gauche et ne rend la main qu'une fois le dernier caractère sorti de l'écran. Le texte est écrit comme avec `text(texte, x, y)` à l'échelle 1, à 8 pixels par caractère, sur les lignes du milieu de l'écran : 8 lignes de haut sur une V1a ou une V1b, 16 sur une V1c.
- Le texte avance de 2 pixels par image, et une image dure `delayMs` millisecondes, 80 par défaut. Un texte de n caractères demande donc (largeur + 8 × n) / 2 images, avec une pause après chacune sauf la dernière : `scroll("Faster, in green", 30, SteamiRgb(0, 255, 0))` passe à 30 ms.
- Le dernier argument, `SteamiRgb`, change la couleur du texte, blanche (`STEAMI_WHITE`) par défaut. Sans délai à donner, `scroll(texte, couleur)` suffit.
- Chaque image n'envoie à l'écran que les lignes de la bande du texte. La bande est effacée en noir à chaque image et reste noire à la fin, le reste de l'écran est conservé : `scroll()` convient donc à un fond noir. Un texte vide ne dessine rien.

## En MicroPython

Le même programme s'appelle [Texte défilant](../../../../../micropython/reference/exemples/steami-board/ecran/texte-defilant.md) en MicroPython (`scroll_text.py`), avec les mêmes durées.
