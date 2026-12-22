---
title: Pilotes SSD1327 et GC9A01
sidebar_position: 3
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import micropython from '@site/micropython.json';

<!-- cspell:ignore blit framebuf viper -->

# Pilotes SSD1327 et GC9A01

Le driver de l'écran de chaque release offre ce que `steami.Screen` n'a pas, comme les niveaux de gris en valeurs brutes, les méthodes complètes de `framebuf` ou le réglage du contraste. Il ne marche que sur une carte qui a cet écran. Un programme utilise soit `steami.Screen`, soit le driver : les deux à la fois réserveraient deux images en mémoire pour le même écran.

<ReleaseTabs>
<Release releases="v1a v1b">

Écran OLED rond 128 × 128, 16 niveaux de gris (contrôleur SSD1327). Driver : [`ssd1327`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327). Ce programme ne s'adresse qu'à une V1a ou une V1b : l'écran d'une V1c a un autre contrôleur, et sur une V1c le programme s'arrête sans erreur et sans effet durable, mais n'affiche rien d'utile : cet écran est un GC9A01.

```python file=.external/micropython-steami-lib/lib/ssd1327/examples/shades.py

```

**À l'écran** :

![Écran rond de 128 pixels d'une V1a ou V1b : 16 bandes horizontales, du noir en haut au blanc en bas, une par niveau de gris](/img/software/micropython/jumelles/ecran-niveaux-gris-v1b.webp)

Le programme crée l'écran, remplit 16 bandes de 8 pixels de haut, une par niveau de gris, de `0` (noir) en haut à `15` (blanc) en bas, avec `display.framebuf.fill_rect()`, puis appelle `show()`. Le dessin se fait en mémoire (`fill`, `pixel`, `line`, `fill_rect`, `text`, `scroll`, et toutes les méthodes de `display.framebuf`, comme `ellipse`) ; rien n'apparaît avant l'appel à `show()`. Quand seule une bande horizontale a changé, `show_rows(y, h)` n'envoie que les `h` lignes à partir de la ligne `y` : l'affichage est plus rapide. Les couleurs sont les niveaux de gris, de `0` (noir) à `15` (blanc). `contrast(0…255)`, `invert(True)` et `rotate(True)` règlent l'affichage, `power_off()` et `power_on()` éteignent et rallument l'écran.

Les [16 exemples du driver](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/ssd1327/examples) (texte, formes, défilement, image, cube en 3D…) ne tournent que sur une V1a ou une V1b.

Exemples à essayer sur la carte : [Exemples SSD1327](../../reference/exemples/ssd1327.md).

</Release>
<Release releases="v1c">

Écran TFT rond 240 × 240 en couleur (contrôleur GC9A01). Driver : [`gc9a01`](https://github.com/steamicc/micropython-steami-lib/tree/main/lib/gc9a01).

```python file=.external/micropython-steami-lib/lib/gc9a01/examples/palette.py

```

**À l'écran** :

![Écran rond de 240 pixels d'une V1c : Palette en titre, une grille de 16 cases numérotées de 0 à 15, du noir et des gris aux couleurs vives](/img/software/micropython/jumelles/ecran-palette-v1c.webp)

Créer l'objet ne touche ni aux broches ni au bus : `init()` démarre l'écran et l'efface. Le dessin se fait en mémoire (`fill`, `pixel`, `line`, `rect`, `fill_rect`, `text`, `blit`, et toutes les méthodes de `display.framebuf`) ; rien n'apparaît avant l'appel à `show()`. Quand seule une bande horizontale a changé, `show_rows(y, h)` n'envoie que les `h` lignes à partir de la ligne `y` : l'affichage est plus rapide. Les couleurs sont les indices de la palette, de 0 à 15, et non des triplets : ce programme les affiche toutes. `text()` écrit avec la police de 8 × 8 pixels de `framebuf`, sans accents. `power_off()` et `power_on()` éteignent et rallument l'écran ; le rétroéclairage reste toujours allumé. Ce programme est expliqué dans [Exemples GC9A01](../../reference/exemples/gc9a01.md#color_palette).

Les neuf autres <a href={`https://github.com/steamicc/micropython-steami-lib/tree/${micropython.version}/lib/gc9a01/examples`}>exemples du driver</a> ne tournent que sur une V1c. Ce sont les équivalents des [exemples Arduino du GC9A01](../../../arduino/reference/exemples/gc9a01.md) :

- [framebuf_pixels.py](../../reference/exemples/gc9a01.md#framebuf_pixels) allume un pixel blanc au centre et quatre pixels de couleur ([framebuf_pixels](../../../arduino/reference/exemples/gc9a01.md#framebuf_pixels) en Arduino) ;
- [framebuf_rects.py](../../reference/exemples/gc9a01.md#framebuf_rects) dessine cinq carrés de couleur emboîtés ([framebuf_rects](../../../arduino/reference/exemples/gc9a01.md#framebuf_rects)) ;
- [framebuf_lines.py](../../reference/exemples/gc9a01.md#framebuf_lines) trace une étoile de segments, du rouge au bleu en passant par le magenta de la palette ([framebuf_lines](../../../arduino/reference/exemples/gc9a01.md#framebuf_lines)) ;
- [framebuf_text.py](../../reference/exemples/gc9a01.md#framebuf_text) écrit cinq mots centrés, de couleurs différentes ([framebuf_text](../../../arduino/reference/exemples/gc9a01.md#framebuf_text)) ;
- [invert.py](../../reference/exemples/gc9a01.md#invert) inverse les couleurs une seconde sur deux, avec `invert()` ([invert](../../../arduino/reference/exemples/gc9a01.md#invert)) ;
- [rotation.py](../../reference/exemples/gc9a01.md#rotation) retourne l'image de 180° toutes les deux secondes avec `rotate()`, qui envoie lui-même l'image à l'écran ([rotation](../../../arduino/reference/exemples/gc9a01.md#rotation)) ;
- [random_pixels.py](../../reference/exemples/gc9a01.md#random_pixels) ajoute à chaque image 50 pixels, de place et de couleur tirées au hasard ([random_pixels](../../../arduino/reference/exemples/gc9a01.md#random_pixels)) ;
- [framebuf_scroll.py](../../reference/exemples/gc9a01.md#framebuf_scroll) fait monter des lignes de texte sans fin avec `scroll()` ([framebuf_scroll](../../../arduino/reference/exemples/gc9a01.md#framebuf_scroll)) ;
- [cube-3d](../../reference/exemples/gc9a01.md#rotating_3d_cube) fait tourner un cube en 3D, en perspective, sur deux axes ([rotating_3d_cube](../../../arduino/reference/exemples/gc9a01.md#rotating_3d_cube)).

Exemples à essayer sur la carte : [Exemples GC9A01](../../reference/exemples/gc9a01.md).

</Release>
</ReleaseTabs>
