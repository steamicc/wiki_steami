---
title: Texte défilant
sidebar_position: 8
description: "Faire défiler un texte trop long pour l'écran."
---

import EssayerExemple from '@site/src/components/EssayerExemple';
import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Texte défilant

Ce croquis de la bibliothèque STeaMi fait défiler un texte blanc de droite à gauche, puis un second, plus rapide et en vert. Sur une V1a ou une V1b, le vert devient un gris.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/ScreenScroll/ScreenScroll.ino

```

<EssayerExemple id="STEAMI_BOARD/ScreenScroll" />

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi` :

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

`scroll(texte, délaiMs, couleur)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, comme `display.scroll()` de la micro:bit, et ne rend la main qu'une fois le dernier caractère sorti. Le texte avance de 2 pixels par image, une image durant 80 ms par défaut, et prend le blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran, le reste de l'image est conservé, ce qui convient à un fond noir.

C'est le même widget que `Screen.scroll()` en MicroPython, où `screen.scroll("x", delay_ms=30, color=C)` s'écrit ici `screen.scroll("x", 30, C)` (voir [De MicroPython à Arduino](/docs/software/arduino/explorer/ecran#de-micropython-à-arduino)).

Le croquis est expliqué ligne par ligne dans [ScreenScroll](/docs/software/arduino/reference/exemples/steami-board/ecran/texte-defilant).
