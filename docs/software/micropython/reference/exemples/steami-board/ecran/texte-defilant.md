---
title: 'Exemple scroll_text.py : texte défilant'
sidebar_position: 13
sidebar_label: 'Texte défilant'
description: "Exemple scroll_text.py de la bibliothèque steami_screen de MicroPython : faire défiler un texte de droite à gauche, d'abord en blanc, puis plus vite et en vert."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

<!-- cspell:ignore ddap celsius minmax pullup -->

# Exemple scroll_text.py : texte défilant

Exemple `scroll_text.py` de la bibliothèque `steami_screen` ([micropython-steami-lib](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/steami_screen/examples)).

**Objectif** : faire défiler un texte sur l'écran, d'abord en blanc, puis plus vite et en vert, comme avec `display.scroll()` de la micro:bit.

## Ce qu'on observe

Un texte blanc traverse l'écran de droite à gauche, sur la ligne du milieu, comme avec `display.scroll()` de la micro:bit. Le premier, `Hello STeaMi, this text scrolls across the screen`, dure environ 25 secondes sur une V1c et 21 secondes sur une V1a ou une V1b. Après une pause d'une demi-seconde, `Faster, in green` passe plus vite et en vert, en 5 secondes environ sur une V1c et 4 sur une V1a ou une V1b. Puis le programme recommence. Sur une V1a ou une V1b, le vert devient un gris.

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi`, pour rester légères.

<ReleaseTabs>
<Release releases="v1a v1b">

<video src="/img/software/micropython/scroll-text-v1b.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1b pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
<Release releases="v1c">

<video src="/img/software/micropython/scroll-text-v1c.webm" autoPlay loop muted playsInline width="360" aria-label="Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu">
Vidéo de la V1c pendant le programme : le texte Hello STeaMi, en blanc, traverse l'écran rond de droite à gauche sur la ligne du milieu.
</video>

</Release>
</ReleaseTabs>

## Le programme

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/scroll_text.py

```

## Comment ça marche

`screen.begin()` réserve la mémoire de l'image dès le début du programme, quand il en reste le plus. La boucle appelle `scroll()` deux fois, avec une pause de 500 ms entre les deux. La fonction est décrite dans [Texte défilant](../../../../explorer/ecran/widgets/texte-defilant.md) ; voici ce que cet exemple y règle.

- `scroll(texte)` fait défiler une ligne de la droite vers la gauche et ne rend la main qu'une fois le dernier caractère sorti de l'écran. Le texte est écrit comme avec `text(texte, at=(x, y))` à l'échelle 1, à 8 pixels par caractère, sur les lignes du milieu de l'écran, là où l'écran rond est le plus large : 8 lignes de haut sur une V1a ou une V1b, 16 sur une V1c.
- Le texte avance de 2 pixels par image, et une image dure `delay_ms` millisecondes, 80 par défaut. Un texte de n caractères demande donc (largeur + 8 × n) / 2 images, avec une pause après chacune sauf la dernière : 30 ms (`delay_ms=30`) rend le défilement presque trois fois plus rapide.
- `color=` change la couleur du texte, blanc par défaut. Le deuxième appel passe `(0, 255, 0)`.
- Chaque image n'envoie à l'écran que les lignes de la bande du texte. La bande est effacée en noir à chaque image et reste noire à la fin, le reste de l'écran est conservé : `scroll()` convient donc à un fond noir. Un texte vide ne dessine rien.

## En Arduino

Le même exemple s'appelle [ScreenScroll](../../../../../arduino/reference/exemples/steami-board/ecran/texte-defilant.md) dans la bibliothèque Arduino : c'est le même programme, avec les mêmes durées.
