---
title: Dessiner
sidebar_position: 1
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';
import TOCInline from '@theme/TOCInline';

<!-- cspell:ignore colour hline vline -->

# Dessiner

`SteamiDisplay` dessine des formes et du texte en pixels, dans l'image que `show()` envoie à l'écran. Pour afficher une mesure sans calculer de coordonnées, les [widgets](./widgets/index.md) de `SteamiScreen` se placent seuls sur l'écran rond.

Sur cette page :

<TOCInline toc={toc} maxHeadingLevel={2} />

## Dessiner avec SteamiDisplay

```cpp file=.external/arduino-steami-sample/examples/ecran/bonjour/bonjour.ino

```

<EssayerExemple id="ecran/bonjour" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : un cercle vert le long du bord et Bonjour ! au centre](/img/software/arduino/jumelles/ecran-bonjour-v1c.png)

</Release>
</ReleaseTabs>

`begin()` reconnaît la release, comme les classes des capteurs, puis démarre son écran : le SSD1327 sur une V1a ou une V1b, le GC9A01 sur une V1c. Le même programme dessine la même image sur les deux : `centerX()`, `centerY()` et `radius()` donnent le centre et le rayon de l'écran rond, `(64, 64)` et 64 sur une V1a ou une V1b, `(120, 120)` et 120 sur une V1c ; `width()` et `height()` donnent sa taille en pixels, `(0, 0)` étant le coin en haut à gauche, `x` vers la droite et `y` vers le bas. Placer les formes à partir du centre, avec des fractions du rayon, donne ainsi la même scène sur les deux écrans.

Le dessin se fait dans une image en mémoire, et rien n'apparaît avant l'appel à `show()`, qui l'envoie en entier à l'écran. Ce qui dépasse de l'écran est coupé, sans erreur. Les fonctions de dessin :

- `clear(couleur)` remplit l'image, de noir par défaut ;
- `pixel(x, y, couleur)` allume un pixel ;
- `line(x1, y1, x2, y2, couleur)` trace un segment, `hline(x, y, w, couleur)` un trait horizontal de `w` pixels et `vline(x, y, h, couleur)` un trait vertical de `h` pixels ;
- `rect(x, y, w, h, couleur)`, `circle(cx, cy, r, couleur)` et `triangle(x0, y0, x1, y1, x2, y2, couleur)` tracent un contour, et une forme pleine avec `true` en dernier argument ;
- `arc(cx, cy, r, début, étendue, couleur, épaisseur)` trace un morceau d'anneau : les angles sont en degrés, 0 en haut comme midi sur une montre, en tournant dans le sens des aiguilles ; `r` est le bord extérieur, et l'épaisseur va vers l'intérieur ;
- `text(texte, x, y, couleur)` écrit un texte (voir [Le texte](#le-texte)).

`show()` prend au moins 58 ms environ sur une V1c, dont l'image fait 115 200 octets, et 8,2 ms environ sur une V1a ou une V1b, dont l'image est 14 fois plus petite : c'est ce qui limite la vitesse d'une animation. `rotate(true)` retourne l'image de 180°, `invert(true)` inverse l'écran, `powerOff()` et `powerOn()` l'éteignent et le rallument.

L'exemple [Drawing](../exemples/steami-board/ecran/formes.md) dessine une galerie de formes avec cette classe.

### Les formes

```cpp file=.external/arduino-steami-sample/examples/ecran/formes/formes.ino

```

<EssayerExemple id="ecran/formes" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : deux lignes vertes en croix, un carré bleu autour d'un disque jaune plein et un petit carré blanc plein en bas à droite](/img/software/arduino/jumelles/ecran-formes-v1c.png)

</Release>
</ReleaseTabs>

Ce programme place chaque forme à partir de `centerX()`, `centerY()` et `radius()`, et non en pixels écrits en dur : la scène garde les mêmes proportions sur les deux écrans. L'écran est rond : les coins de l'image ne s'affichent pas.

### Les couleurs

Les couleurs sont des valeurs `SteamiRgb`. Sur une V1c, elles s'affichent telles quelles ; sur une V1a ou une V1b, chacune devient l'un des 16 niveaux de gris de l'écran, de 0 (noir) à 15 (blanc), d'après sa luminosité. La bibliothèque en nomme dix :

| Constante          | Rouge, vert, bleu | Niveau de gris (V1a, V1b) |
| ------------------ | ----------------- | :-----------------------: |
| `STEAMI_BLACK`     | 0, 0, 0           |             0             |
| `STEAMI_GRID_DARK` | 51, 51, 51        |             3             |
| `STEAMI_DARK`      | 102, 102, 102     |             6             |
| `STEAMI_BLUE`      | 85, 85, 255       |             6             |
| `STEAMI_RED`       | 255, 85, 85       |             8             |
| `STEAMI_GRAY`      | 153, 153, 153     |             9             |
| `STEAMI_LIGHT`     | 187, 187, 187     |            11             |
| `STEAMI_GREEN`     | 119, 255, 119     |            12             |
| `STEAMI_YELLOW`    | 255, 255, 85      |            14             |
| `STEAMI_WHITE`     | 255, 255, 255     |            15             |

Une autre couleur s'écrit avec ses trois composantes, de 0 à 255 : `SteamiRgb orange(255, 128, 0);`, ou `{255, 128, 0}` partout où une couleur est attendue. `SteamiRgb::gray(8)` donne un niveau de gris, de 0 à 15. Un nombre seul n'est pas une couleur : écrire `SteamiRgb::gray(15)`, et non `15`.

Ce programme dessine neuf bandes, dont une orange, qui n'a pas de constante : `SteamiRgb ORANGE(255, 165, 0);`. La hauteur d'une bande, 10 pixels sur l'écran de 128 pixels, est ramenée à l'écran utilisé par `u(10)`, soit 18 pixels sur celui de 240 : `u(v)` convertit une longueur donnée pour l'écran de 128 pixels (`v × width() / 128`, arrondi vers zéro), comme `screen.u()` en MicroPython.

```cpp file=.external/arduino-steami-sample/examples/ecran/couleurs/couleurs.ino

```

<EssayerExemple id="ecran/couleurs" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : des bandes horizontales : blanc, trois gris, rouge, vert, bleu, jaune et orange](/img/software/arduino/jumelles/ecran-couleurs-v1c.png)

</Release>
</ReleaseTabs>

Les fonctions de dessin ne corrigent jamais une couleur : sur l'écran en niveaux de gris, `STEAMI_BLUE` sur `STEAMI_DARK` est invisible, puisque les deux donnent le niveau 6. Les widgets de `SteamiScreen`, eux, éclaircissent au besoin la partie remplie d'une barre ou d'une jauge et l'élément sélectionné d'un menu, pour qu'ils restent au moins 4 niveaux au-dessus de leur fond.

### Le texte

`text(texte, x, y, couleur)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. Le texte n'est coupé que par les bords de l'écran, pas par le cercle. La police dépend de l'écran :

- sur une V1a ou une V1b, des caractères de 8 × 8 pixels, sans les accents : `é` s'affiche `e` ;
- sur une V1c, la police Spleen, en caractères de 8 pixels de large et 16 de haut, avec les lettres accentuées.

`°` est dessiné sur les deux écrans. Les lettres accentuées du français (`à`, `â`, `ç`, `é`, `è`, `ê`, `ë`, `î`, `ï`, `ô`, `ù`, `û`, `ü`, `ÿ`, ainsi que `ä` et `ö`) et leurs majuscules sont dessinées sur une V1c et ramenées à la lettre simple sur une V1a ou une V1b. Tout autre caractère s'affiche `?`.

Un dernier argument facultatif, l'échelle (1 par défaut), agrandit le texte autant de fois. `textWidth(texte)` donne la largeur d'un texte en pixels, la même sur les deux écrans : 8 pixels par caractère à l'échelle 1, en comptant les caractères et non les octets (`é` occupe deux octets mais un seul caractère). `textHeight()` donne la hauteur d'une ligne : 8 pixels sur une V1a ou une V1b, 16 sur une V1c, fois l'échelle. Le programme « Bonjour ! » de [Dessiner avec SteamiDisplay](#dessiner-avec-steamidisplay) s'en sert pour centrer le texte. Pour empiler des lignes, `textHeight()` remplace une hauteur écrite en dur, qui ne serait juste que sur un des deux écrans :

```cpp
const int16_t h = ecran.textHeight();      // 8 sur une V1a ou une V1b, 16 sur une V1c
ecran.text("Ligne 1", 20, 50);
ecran.text("Ligne 2", 20, 50 + h);         // juste en dessous, sur les deux écrans
```

`SteamiDisplay::CHAR_H`, qui vaut 8, ne donne la hauteur d'une ligne que sur l'écran de 128 pixels : utiliser `textHeight()`, qui donne la hauteur sur les deux écrans.

Ce programme centre trois lignes, deux à l'échelle 1 et une à l'échelle 2, avec `textWidth()` et `textHeight()`, puis écrit deux textes à des positions cardinales ; il affiche aussi `maxChars()` dans le moniteur série :

```cpp file=.external/arduino-steami-sample/examples/ecran/texte/texte.ino

```

<EssayerExemple id="ecran/texte" source="sample" />

**À l'écran**, sur une V1c :

<ReleaseTabs>
<Release releases="v1c">

![Écran rond de 240 pixels d'une V1c : Nord en jaune en haut, Lundi, Été et 23°C en grand au centre, Sud en bas](/img/software/arduino/jumelles/ecran-texte-v1c.png)

</Release>
</ReleaseTabs>

`maxChars()` donne le nombre de caractères qui tiennent dans la largeur à l'échelle 1.
