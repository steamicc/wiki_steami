---
title: "Formes"
sidebar_position: 1
---

import EssayerExemple from '@site/src/components/EssayerExemple';


<!-- cspell:ignore colour dbfs lroundf vline rssi -->

# Formes

<!-- ORIGINE steami-board.md#drawing : Drawing -->
**Ce qu'on observe** : l'écran affiche une galerie de formes, centrée sur la partie ronde de la carte. Un cercle gris foncé suit le bord de l'écran, et une jauge en arc de cercle, ouverte vers le bas, est remplie de vert sur sa moitié gauche. En haut, `STeaMi` s'écrit en blanc et, juste en dessous, `20°C é` en jaune. Au milieu, un rectangle bleu dans un cadre gris clair, à gauche, fait face à un disque rouge, à droite. En bas, un trait gris horizontal passe au-dessus d'un triangle jaune pointe en haut. Sur une V1c, ces formes sont en couleur ; sur une V1a ou une V1b, la même scène s'affiche en niveaux de gris, à la taille de l'écran, et la seconde ligne s'écrit `20°C e`, sans accent.

L'image ne change plus ensuite. Après la ligne de la release, par exemple `[STeaMi] Board V1c (read from the board config, revision 131)`, la console écrit toutes les deux secondes le temps mis à envoyer l'image à l'écran, en microsecondes : `show(): <durée> us`.

![Écran rond d'une V1c pendant l'exemple Drawing : à gauche, un arc vert clair, prolongé à droite par le fond gris très foncé de la jauge ; en haut, STeaMi en blanc et 20°C é en jaune ; au milieu, un rectangle bleu à gauche et un disque rouge à droite, au-dessus d'un trait gris ; en bas, un triangle jaune pointe en haut](/img/software/arduino/steami-board-screen-drawing.png)

Sur la capture, le fond gris très foncé de la jauge prolonge l'arc vert à droite.

```cpp file=.external/arduino-steami/examples/STEAMI_BOARD/Drawing/Drawing.ino

```

**Comment ça marche** : `SteamiDisplay screen;` crée la classe de l'écran, sans toucher au matériel. `screen.begin()` reconnaît la release, comme les autres classes, puis choisit l'écran de cette release : le GC9A01 sur une V1c (voir les [exemples GC9A01](../../gc9a01.md)), le SSD1327 sur une V1a ou une V1b (voir les [exemples SSD1327](../../ssd1327.md)). Il démarre l'écran avec une image en mémoire vive, sur laquelle se fait le dessin : 115 200 octets d'un seul bloc sur une V1c, 8 192 octets sur une V1a ou une V1b. C'est pourquoi l'exemple appelle `screen.begin()` au tout début de `setup()`, tant que la mémoire est encore libre.

Les coordonnées sont les pixels de l'écran : `(0, 0)` en haut à gauche, `x` vers la droite, `y` vers le bas. `centerX()`, `centerY()` et `radius()` donnent le centre et le rayon de l'écran rond : `(120, 120)` et 120 sur une V1c, `(64, 64)` et 64 sur une V1a ou une V1b. Le programme place chaque forme à partir du centre, avec des fractions du rayon `r` : le même code dessine la même scène sur les deux écrans. `s` vaut 2 sur l'écran de 240 pixels et 1 sur celui de 128 pixels : il ne règle que la jauge : son épaisseur (6 × s) et son écart au bord de l'écran (4 × s). Le texte, lui, garde la taille de la police de l'écran : des caractères de 8 pixels de large et 16 de haut sur une V1c (la police Spleen), de 8 × 8 pixels sur une V1a ou une V1b. `textWidth()` donne la largeur d'un texte en pixels, en comptant les caractères et non les octets : `°` et `é` occupent deux octets chacun en UTF-8, mais un seul caractère. Le programme s'en sert pour centrer les deux textes. `textHeight()` donne la hauteur d'une ligne, 16 pixels sur une V1c et 8 sur une V1a ou une V1b : la seconde ligne commence une ligne et demie sous la première. Sur une V1c, `é` est dessiné avec son accent ; sur une V1a ou une V1b, la police n'a pas de lettres accentuées et `é` s'affiche `e`. `°` a son propre dessin sur les deux écrans.

Les fonctions de dessin :

- `clear()` remplit l'image de noir.
- `circle(x, y, rayon, couleur)` trace un cercle ; avec `true` en dernier argument, un disque plein.
- `rect(x, y, w, h, couleur)` trace le contour d'un rectangle de `w` pixels de large et `h` de haut, dont le coin en haut à gauche est `(x, y)` ; avec `true`, un rectangle plein.
- `triangle(x0, y0, x1, y1, x2, y2, couleur, true)` remplit le triangle de ces trois sommets.
- `line(x1, y1, x2, y2, couleur)` trace un segment.
- `arc(x, y, rayon, début, étendue, couleur, épaisseur)` trace un morceau d'anneau. Les angles sont en degrés : 0 en haut, comme midi sur une montre, en tournant dans le sens des aiguilles. `rayon` est le bord extérieur, et l'épaisseur va vers l'intérieur. La jauge part de 225°, en bas à gauche : le fond, gris très foncé, s'étend sur 270° jusqu'en bas à droite ; le vert, sur 135°, s'arrête en haut.
- `text(texte, x, y, couleur)` écrit un texte dont le coin en haut à gauche du premier caractère est `(x, y)`. Un dernier argument facultatif, l'échelle (1 par défaut), l'agrandit autant de fois.
- `textHeight()` renvoie la hauteur d'une ligne de texte en pixels : 8 fois l'échelle sur l'écran de 128 pixels, 16 fois sur celui de 240. Pour empiler des lignes, elle remplace une hauteur écrite en dur, qui ne serait juste que sur un des deux écrans.

Ce qui dépasse de l'écran est coupé, sans erreur. Les couleurs sont des constantes `SteamiRgb` : `STEAMI_WHITE`, `STEAMI_GREEN`, `STEAMI_RED`… Sur une V1c, elles s'affichent telles quelles. Sur une V1a ou une V1b, chacune devient l'un des 16 niveaux de gris, d'après sa luminosité : le jaune et le vert, clairs, ressortent plus que le rouge et le bleu.

Comme avec les drivers des écrans, le dessin se fait dans l'image en mémoire, et rien n'apparaît avant `show()`, qui l'envoie en entier. `setup()` dessine la scène une seule fois ; `loop()` renvoie la même image toutes les deux secondes, seulement pour mesurer `show()` avec `micros()`. L'envoi prend au moins 58 ms environ sur une V1c et 8,2 ms environ sur une V1a ou une V1b, dont l'image est 14 fois plus petite.

Si `begin()` échoue, la bibliothèque écrit un message codé, puis l'exemple écrit `No screen:` suivi du texte de `error()`, et plus rien ensuite. Quand la release reste inconnue (message `E01`), le message est `[STeaMi] SteamiDisplay: cannot tell if this board is a V1a/V1b or a V1c. Add #define STEAMI_BOARD_V1C (or V1B) before #include <STeaMi.h>. (E30)`, puis `No screen: unknown board` : forcer la release (voir [Forcer la release](../../../carte.md#forcer-la-release)). Quand l'image de la V1c ne trouve pas 115 200 octets d'un seul bloc, le message est `E31`, puis `No screen: no memory`. Dans les deux cas, `loop()` teste `isAvailable()` et ne fait rien.

Cet exemple marche sur les trois releases. Les exemples GC9A01 et SSD1327, eux, appellent directement le driver de leur écran et ne marchent que sur leur release.

<EssayerExemple id="STEAMI_BOARD/Drawing" />
