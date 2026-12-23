---
title: Texte défilant
sidebar_position: 8
description: "Faire défiler un texte trop long pour l'écran."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';

# Texte défilant

Ce programme de la bibliothèque STeaMi fait défiler un texte blanc de droite à gauche, puis un second, plus rapide et en vert. Sur une V1a ou une V1b, le vert devient un gris.

```python file=.external/micropython-steami-lib/lib/steami_screen/examples/scroll_text.py

```

Les vidéos montrent le même défilement avec un texte plus court, `Hello STeaMi` :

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

`scroll(texte, delay_ms=80, color=None)` fait défiler une ligne de texte de la droite vers la gauche, sur les lignes du milieu de l'écran, comme `display.scroll()` de la micro:bit. L'appel bloque jusqu'à ce que le dernier caractère ait quitté l'écran. Le texte avance de 2 pixels par image, une image durant `delay_ms` millisecondes, et prend le blanc par défaut. Seules les lignes de la bande du texte sont envoyées à l'écran et laissées noires à la fin, le reste de l'image est conservé : mieux vaut un fond noir.

Le programme de la bibliothèque est expliqué ligne par ligne dans [scroll_text.py](/docs/software/micropython/reference/exemples/steami-board/ecran/texte-defilant).
