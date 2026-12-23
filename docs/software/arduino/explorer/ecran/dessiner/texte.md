---
title: Le texte
sidebar_position: 3
description: "Écrire du texte sur l'écran, où l'on veut et à la taille voulue."
---

import ReleaseTabs, { Release } from '@site/src/components/ReleaseTabs';
import EssayerExemple from '@site/src/components/EssayerExemple';

# Le texte

`text(texte, x, y, couleur)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. Le texte n'est coupé que par les bords de l'écran, pas par le cercle. La police dépend de l'écran :

- sur une V1a ou une V1b, des caractères de 8 × 8 pixels, sans les accents : `é` s'affiche `e` ;
- sur une V1c, la police Spleen, en caractères de 8 pixels de large et 16 de haut, avec les lettres accentuées.

`°` est dessiné sur les deux écrans. Les lettres accentuées du français (`à`, `â`, `ç`, `é`, `è`, `ê`, `ë`, `î`, `ï`, `ô`, `ù`, `û`, `ü`, `ÿ`, ainsi que `ä` et `ö`) et leurs majuscules sont dessinées sur une V1c et ramenées à la lettre simple sur une V1a ou une V1b. Tout autre caractère s'affiche `?`.

Un dernier argument facultatif, l'échelle (1 par défaut), agrandit le texte autant de fois. `textWidth(texte)` donne la largeur d'un texte en pixels, la même sur les deux écrans : 8 pixels par caractère à l'échelle 1, en comptant les caractères et non les octets (`é` occupe deux octets mais un seul caractère). `textHeight()` donne la hauteur d'une ligne : 8 pixels sur une V1a ou une V1b, 16 sur une V1c, fois l'échelle. Le programme « Bonjour ! » de [Dessiner avec SteamiDisplay](./index.md#dessiner-avec-steamidisplay) s'en sert pour centrer le texte. Pour empiler des lignes, `textHeight()` remplace une hauteur écrite en dur, qui ne serait juste que sur un des deux écrans :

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

![Écran rond de 240 pixels d'une V1c : Nord en jaune en haut, Lundi, Été et 23°C en grand au centre, Sud en bas](/img/software/arduino/jumelles/ecran-texte-v1c.webp)

</Release>
</ReleaseTabs>

`maxChars()` donne le nombre de caractères qui tiennent dans la largeur à l'échelle 1.
